"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Lock,
  Mail,
  User,
  Phone,
  Building,
  FileCheck,
  AlertCircle,
  ShieldAlert,
} from "lucide-react";
import {
  customerSignupSchema,
  vendorSignupSchema,
  type CustomerSignupInput,
  type VendorSignupInput,
} from "@/lib/validation/auth";
import { signUpCustomer, signUpVendor } from "@/lib/services/auth";
import { Button, Input, Select, Checkbox, Tabs, useToast } from "@/components/ui";

export default function SignupPage() {
  const router = useRouter();
  const toast = useToast();
  const [selectedRole, setSelectedRole] = useState<string>("customer");
  const [formError, setFormError] = useState<string | null>(null);

  // Customer Form
  const customerForm = useForm<CustomerSignupInput>({
    resolver: zodResolver(customerSignupSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      password: "",
      confirm_password: "",
      terms: true,
    },
  });

  // Vendor Form
  const vendorForm = useForm<VendorSignupInput>({
    resolver: zodResolver(vendorSignupSchema),
    defaultValues: {
      business_name: "",
      registration_no: "",
      business_type: "repair_shop",
      full_name: "",
      email: "",
      phone: "",
      password: "",
      confirm_password: "",
      terms: true,
    },
  });

  const onCustomerSubmit = async (data: CustomerSignupInput) => {
    setFormError(null);
    const res = await signUpCustomer(data);
    if (res.error) {
      setFormError(res.error);
      return;
    }
    toast.success("Account Created", "Welcome to ReLoop!");
    router.push(res.redirectPath || "/customer/dashboard");
    router.refresh();
  };

  const onVendorSubmit = async (data: VendorSignupInput) => {
    setFormError(null);
    const res = await signUpVendor(data);
    if (res.error) {
      setFormError(res.error);
      return;
    }
    toast.success(
      "Vendor Application Submitted",
      "Your registration is pending review by the operations team."
    );
    router.push(res.redirectPath || "/vendor/pending-verification");
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="text-xs text-charcoal-500 hover:text-forest-700 inline-flex items-center gap-1 font-display transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to site</span>
        </Link>
        <span className="text-xs text-charcoal-500">
          Already registered?{" "}
          <Link
            href="/login"
            className="font-display font-semibold text-forest-700 hover:underline"
          >
            Sign in
          </Link>
        </span>
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
          Create Your ReLoop Account
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600">
          Select your registration type below.
        </p>
      </div>

      {/* Role Tabs: Customer vs Vendor only (Section 5.8) */}
      <div className="pt-1">
        <Tabs
          variant="pill"
          activeTab={selectedRole}
          onChange={(tab) => {
            setSelectedRole(tab);
            setFormError(null);
          }}
          tabs={[
            { id: "customer", label: "Customer (Individuals)" },
            { id: "vendor", label: "Vendor / Repair Business" },
          ]}
        />
      </div>

      {formError && (
        <div className="p-3.5 rounded-lg border border-status-error-border bg-status-error-bg text-status-error-text text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      {/* CUSTOMER REGISTRATION FORM */}
      {selectedRole === "customer" && (
        <form
          onSubmit={customerForm.handleSubmit(onCustomerSubmit)}
          className="space-y-4"
        >
          <Input
            label="Full Name"
            placeholder="e.g. Aarti Patil"
            leftIcon={<User className="w-4 h-4" />}
            error={customerForm.formState.errors.full_name?.message}
            {...customerForm.register("full_name")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Email Address"
              type="email"
              placeholder="aarti@example.com"
              leftIcon={<Mail className="w-4 h-4" />}
              error={customerForm.formState.errors.email?.message}
              {...customerForm.register("email")}
            />
            <Input
              label="Mobile Phone"
              placeholder="9876543210"
              leftIcon={<Phone className="w-4 h-4" />}
              error={customerForm.formState.errors.phone?.message}
              {...customerForm.register("phone")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              error={customerForm.formState.errors.password?.message}
              {...customerForm.register("password")}
            />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              error={customerForm.formState.errors.confirm_password?.message}
              {...customerForm.register("confirm_password")}
            />
          </div>

          <div className="pt-1">
            <Checkbox
              label="I accept the ReLoop circular recycling terms and data privacy policy."
              error={customerForm.formState.errors.terms?.message}
              {...customerForm.register("terms")}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full justify-center mt-2"
            isLoading={customerForm.formState.isSubmitting}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Create Customer Account
          </Button>
        </form>
      )}

      {/* VENDOR REGISTRATION FORM */}
      {selectedRole === "vendor" && (
        <form
          onSubmit={vendorForm.handleSubmit(onVendorSubmit)}
          className="space-y-4"
        >
          <div className="p-3 rounded-lg border border-signal/30 bg-amber-50/50 text-xs text-charcoal-700 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-signal mt-0.5 flex-shrink-0" />
            <div>
              <span className="font-display font-semibold text-charcoal-900 block">
                Vendor Verification Process
              </span>
              <span>
                Vendor accounts are verified by ReLoop administrators before access to bulk
                wholesale lots and quotation pricing is granted.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Business Legal Name"
              placeholder="e.g. Apex Electronics Ltd"
              leftIcon={<Building className="w-4 h-4" />}
              error={vendorForm.formState.errors.business_name?.message}
              {...vendorForm.register("business_name")}
            />
            <Input
              label="GST / Business Reg No."
              placeholder="e.g. 29AAAAA0000A1Z5"
              leftIcon={<FileCheck className="w-4 h-4" />}
              error={vendorForm.formState.errors.registration_no?.message}
              {...vendorForm.register("registration_no")}
            />
          </div>

          <Select
            label="Primary Business Category"
            options={[
              { value: "repair_shop", label: "Local Electronics Repair Shop" },
              { value: "component_reseller", label: "Component & Chip Reseller" },
              { value: "electronics_refurbisher", label: "Wholesale Refurbisher" },
              { value: "authorized_service_center", label: "Authorized Service Center" },
              { value: "other", label: "Other B2B Recycler / Dismantler" },
            ]}
            error={vendorForm.formState.errors.business_type?.message}
            {...vendorForm.register("business_type")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input
              label="Contact Person"
              placeholder="Managing Director / Owner"
              leftIcon={<User className="w-4 h-4" />}
              error={vendorForm.formState.errors.full_name?.message}
              {...vendorForm.register("full_name")}
            />
            <Input
              label="Business Email"
              type="email"
              placeholder="sales@apex.com"
              leftIcon={<Mail className="w-4 h-4" />}
              error={vendorForm.formState.errors.email?.message}
              {...vendorForm.register("email")}
            />
            <Input
              label="Direct Phone"
              placeholder="9876543210"
              leftIcon={<Phone className="w-4 h-4" />}
              error={vendorForm.formState.errors.phone?.message}
              {...vendorForm.register("phone")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Create Password"
              type="password"
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              error={vendorForm.formState.errors.password?.message}
              {...vendorForm.register("password")}
            />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              error={vendorForm.formState.errors.confirm_password?.message}
              {...vendorForm.register("confirm_password")}
            />
          </div>

          <div className="pt-1">
            <Checkbox
              label="I certify that I represent a registered business entity and accept the ReLoop B2B Parts Recovery Agreement."
              error={vendorForm.formState.errors.terms?.message}
              {...vendorForm.register("terms")}
            />
          </div>

          <Button
            type="submit"
            variant="signal"
            size="lg"
            className="w-full justify-center mt-2"
            isLoading={vendorForm.formState.isSubmitting}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Submit Vendor Application
          </Button>
        </form>
      )}

      {/* Security notice regarding staff and admin accounts */}
      <div className="p-3 rounded-lg bg-sage-50 border border-sage-200 text-xs text-charcoal-500">
        <span className="font-semibold text-charcoal-700">Notice:</span> Collection Staff and
        System Admin accounts are provisioned exclusively by facility administrators and cannot
        be registered through public sign-up.
      </div>
    </div>
  );
}

