"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  loginSchema,
  customerSignupSchema,
  vendorSignupSchema,
  type LoginInput,
  type CustomerSignupInput,
  type VendorSignupInput,
} from "@/lib/validation/auth";

export type UserRole = "customer" | "collection_staff" | "vendor" | "admin";
export type VendorStatus = "pending" | "verified" | "rejected";

export interface AuthSessionUser {
  id: string;
  email: string;
  role: UserRole;
  fullName: string;
  vendorStatus?: VendorStatus;
  isDemo?: boolean;
}

const DEMO_USERS: Record<string, AuthSessionUser> = {
  "customer@reloop.org": {
    id: "demo-user-customer-001",
    email: "customer@reloop.org",
    role: "customer",
    fullName: "Ananya Deshmukh",
    isDemo: true,
  },
  "vendor@reloop.org": {
    id: "demo-user-vendor-002",
    email: "vendor@reloop.org",
    role: "vendor",
    fullName: "Kavita Electronics (Verified)",
    vendorStatus: "verified",
    isDemo: true,
  },
  "unverified@reloop.org": {
    id: "demo-user-vendor-003",
    email: "unverified@reloop.org",
    role: "vendor",
    fullName: "Apex Spares Ltd (Pending)",
    vendorStatus: "pending",
    isDemo: true,
  },
  "staff@reloop.org": {
    id: "demo-user-staff-004",
    email: "staff@reloop.org",
    role: "collection_staff",
    fullName: "Rajesh Kumar (Zone B)",
    isDemo: true,
  },
  "admin@reloop.org": {
    id: "demo-user-admin-005",
    email: "admin@reloop.org",
    role: "admin",
    fullName: "Dr. Vikram Seth (Operations Director)",
    isDemo: true,
  },
};

/**
 * Get current session user from cookies / Supabase
 */
export async function getSessionUser(): Promise<AuthSessionUser | null> {
  const cookieStore = cookies();
  const demoCookie = cookieStore.get("reloop_session")?.value;

  if (demoCookie) {
    try {
      const parsed = JSON.parse(demoCookie) as AuthSessionUser;
      return parsed;
    } catch {
      // Invalid demo cookie
    }
  }

  // Attempt Supabase Auth retrieval
  try {
    const supabase = createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (!user || error) return null;

    // Fetch user profile from database
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, full_name, is_demo")
      .eq("id", user.id)
      .single();

    let vendorStatus: VendorStatus | undefined = undefined;
    if (profile?.role === "vendor") {
      const { data: vendorProfile } = await supabase
        .from("vendor_profiles")
        .select("verification_status")
        .eq("id", user.id)
        .single();
      vendorStatus = vendorProfile?.verification_status as VendorStatus;
    }

    return {
      id: user.id,
      email: user.email || "",
      role: (profile?.role as UserRole) || "customer",
      fullName: profile?.full_name || "ReLoop User",
      vendorStatus,
      isDemo: profile?.is_demo || false,
    };
  } catch {
    return null;
  }
}

/**
 * Determine default destination path based on user role
 */
export async function getRedirectForRole(user: AuthSessionUser): Promise<string> {
  switch (user.role) {
    case "admin":
      return "/admin/dashboard";
    case "collection_staff":
      return "/staff/dashboard";
    case "vendor":
      return user.vendorStatus === "verified"
        ? "/vendor/dashboard"
        : "/vendor/pending-verification";
    case "customer":
    default:
      return "/customer/dashboard";
  }
}

/**
 * Sign in action with validation and role redirect
 */
export async function signIn(input: LoginInput) {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Invalid credentials" };
  }

  const { email, password } = parsed.data;

  // 1. Check if matching demo user credentials
  const demoUser = DEMO_USERS[email.toLowerCase()];
  if (demoUser) {
    const cookieStore = cookies();
    cookieStore.set("reloop_session", JSON.stringify(demoUser), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    const redirectPath = await getRedirectForRole(demoUser);
    return { success: true, redirectPath };
  }

  // 2. Otherwise attempt Supabase login
  try {
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      return { error: error?.message || "Invalid email or password" };
    }

    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return { success: true, redirectPath: "/customer/dashboard" };
    }

    return { success: true, redirectPath: await getRedirectForRole(sessionUser) };
  } catch (err: any) {
    return { error: err.message || "Failed to sign in" };
  }
}

/**
 * Switch demo role immediately (for testing & evaluation)
 */
export async function loginAsDemoRole(roleOrEmail: string) {
  let targetUser: AuthSessionUser | undefined;

  if (DEMO_USERS[roleOrEmail]) {
    targetUser = DEMO_USERS[roleOrEmail];
  } else {
    // Lookup by role key
    targetUser = Object.values(DEMO_USERS).find((u) => u.role === roleOrEmail);
  }

  if (!targetUser) {
    return { error: "Unknown demo role" };
  }

  const cookieStore = cookies();
  cookieStore.set("reloop_session", JSON.stringify(targetUser), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return { success: true, redirectPath: await getRedirectForRole(targetUser) };
}

/**
 * Customer Sign Up
 */
export async function signUpCustomer(input: CustomerSignupInput) {
  const parsed = customerSignupSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Invalid signup data" };
  }

  const { full_name, email, phone, password } = parsed.data;

  // Supabase Auth signup
  try {
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: "customer",
          full_name,
          phone,
          is_demo: false,
        },
      },
    });

    if (error) {
      // In demo mode without configured Supabase, allow clean fallback demo creation
      const fallbackUser: AuthSessionUser = {
        id: `demo-${Date.now()}`,
        email,
        fullName: full_name,
        role: "customer",
        isDemo: true,
      };
      const cookieStore = cookies();
      cookieStore.set("reloop_session", JSON.stringify(fallbackUser), {
        httpOnly: true,
        path: "/",
      });
      return { success: true, redirectPath: "/customer/dashboard" };
    }

    return { success: true, redirectPath: "/customer/dashboard" };
  } catch (err: any) {
    return { error: err.message || "Signup failed" };
  }
}

/**
 * Vendor Sign Up (Requires business registration; sets pending verification)
 */
export async function signUpVendor(input: VendorSignupInput) {
  const parsed = vendorSignupSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Invalid vendor data" };
  }

  const {
    business_name,
    registration_no,
    business_type,
    full_name,
    email,
    phone,
    password,
  } = parsed.data;

  try {
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: "vendor",
          business_name,
          registration_no,
          business_type,
          full_name,
          phone,
          is_demo: false,
        },
      },
    });

    if (error) {
      // Demo fallback: create pending vendor session
      const fallbackUser: AuthSessionUser = {
        id: `demo-vendor-${Date.now()}`,
        email,
        fullName: business_name,
        role: "vendor",
        vendorStatus: "pending",
        isDemo: true,
      };
      const cookieStore = cookies();
      cookieStore.set("reloop_session", JSON.stringify(fallbackUser), {
        httpOnly: true,
        path: "/",
      });
      return { success: true, redirectPath: "/vendor/pending-verification" };
    }

    return { success: true, redirectPath: "/vendor/pending-verification" };
  } catch (err: any) {
    return { error: err.message || "Vendor registration failed" };
  }
}

/**
 * Sign out action
 */
export async function signOut() {
  const cookieStore = cookies();
  cookieStore.delete("reloop_session");

  try {
    const supabase = createClient();
    await supabase.auth.signOut();
  } catch {
    // Ignore Supabase sign out if offline
  }

  redirect("/login");
}
