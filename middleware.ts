import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. First allow static assets, API endpoints that do not require auth, and public routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // 2. Refresh Supabase session headers
  const response = await updateSession(request);

  // 3. Retrieve user session from demo cookie or Supabase cookies
  const sessionCookie = request.cookies.get("reloop_session")?.value;
  let user: {
    role?: "customer" | "collection_staff" | "vendor" | "admin";
    vendorStatus?: "pending" | "verified" | "rejected";
  } | null = null;

  if (sessionCookie) {
    try {
      user = JSON.parse(sessionCookie);
    } catch {
      user = null;
    }
  }

  // 4. Handle Authenticated users visiting /login or /signup
  if (user && (pathname === "/login" || pathname === "/signup")) {
    let target = "/customer/dashboard";
    if (user.role === "admin") target = "/admin/dashboard";
    else if (user.role === "collection_staff") target = "/staff/dashboard";
    else if (user.role === "vendor") {
      target =
        user.vendorStatus === "verified"
          ? "/vendor/dashboard"
          : "/vendor/pending-verification";
    }
    return NextResponse.redirect(new URL(target, request.url));
  }

  // 5. Protected Route Guards

  // A. Admin Routes (/admin/*)
  if (pathname.startsWith("/admin")) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (user.role !== "admin") {
      // Unauthorized role -> redirect to their own dashboard
      const redirectUrl =
        user.role === "vendor"
          ? user.vendorStatus === "verified"
            ? "/vendor/dashboard"
            : "/vendor/pending-verification"
          : user.role === "collection_staff"
          ? "/staff/dashboard"
          : "/customer/dashboard";
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }
  }

  // B. Staff Routes (/staff/*)
  if (pathname.startsWith("/staff")) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (user.role !== "collection_staff" && user.role !== "admin") {
      const redirectUrl =
        user.role === "vendor"
          ? "/vendor/dashboard"
          : "/customer/dashboard";
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }
  }

  // C. Vendor Dashboard Routes (/vendor/*) - Note: /vendor-portal is a public landing page
  if (pathname.startsWith("/vendor/") || pathname === "/vendor") {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (user.role !== "vendor" && user.role !== "admin") {
      const redirectUrl =
        user.role === "collection_staff"
          ? "/staff/dashboard"
          : "/customer/dashboard";
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }

    // Gate unverified vendors: can only view /vendor/pending-verification
    if (
      user.role === "vendor" &&
      user.vendorStatus !== "verified" &&
      pathname !== "/vendor/pending-verification"
    ) {
      return NextResponse.redirect(
        new URL("/vendor/pending-verification", request.url)
      );
    }
  }

  // D. Customer Dashboard Routes (/customer/*)
  if (pathname.startsWith("/customer")) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

