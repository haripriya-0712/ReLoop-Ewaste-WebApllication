"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Lock, Mail, AlertCircle } from "lucide-react";
import { loginSchema, type LoginInput } from "@/lib/validation/auth";
import { signIn } from "@/lib/services/auth";
import { Button, Input, useToast, Skeleton } from "@/components/ui";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const redirectTarget = searchParams.get("redirect") || "";

  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setFormError(null);
    const res = await signIn(data);

    if (res.error) {
      setFormError(res.error);
      return;
    }

    toast.success("Welcome back!", "Redirecting to your dashboard...");
    const dest = redirectTarget || res.redirectPath || "/customer/dashboard";
    router.push(dest);
    router.refresh();
  };

  const fillQuickCredentials = (email: string, pass: string = "demo1234") => {
    setValue("email", email, { shouldValidate: true });
    setValue("password", pass, { shouldValidate: true });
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
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-display font-semibold text-forest-700 hover:underline"
          >
            Sign up
          </Link>
        </span>
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
          Sign In to ReLoop
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600">
          Access your device tracking, customer orders, or vendor procurement.
        </p>
      </div>

      {formError && (
        <div className="p-3.5 rounded-lg border border-status-error-border bg-status-error-bg text-status-error-text text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="your.email@example.com"
          leftIcon={<Mail className="w-4 h-4" />}
          error={errors.email?.message}
          {...register("email")}
        />

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="block text-xs font-display font-medium text-charcoal-700 uppercase tracking-wider">
              Password
            </span>
            <Link
              href="/reset-password"
              className="text-xs text-forest-700 hover:underline font-medium"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            type="password"
            placeholder="••••••••"
            leftIcon={<Lock className="w-4 h-4" />}
            error={errors.password?.message}
            {...register("password")}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center mt-2"
          isLoading={isSubmitting}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Sign In
        </Button>
      </form>

      {/* Quick Autofill Helper for Testing */}
      <div className="pt-4 border-t border-sage-200 space-y-2">
        <span className="text-[11px] font-display uppercase tracking-wider text-charcoal-500 font-semibold block">
          Quick Autofill for Testing Credentials:
        </span>
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => fillQuickCredentials("customer@reloop.org")}
            className="px-2.5 py-1 rounded bg-sage-100 hover:bg-sage-200 text-charcoal-800 font-mono text-[11px] transition-colors"
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => fillQuickCredentials("vendor@reloop.org")}
            className="px-2.5 py-1 rounded bg-sage-100 hover:bg-sage-200 text-charcoal-800 font-mono text-[11px] transition-colors"
          >
            Verified Vendor
          </button>
          <button
            type="button"
            onClick={() => fillQuickCredentials("unverified@reloop.org")}
            className="px-2.5 py-1 rounded bg-sage-100 hover:bg-sage-200 text-charcoal-800 font-mono text-[11px] transition-colors"
          >
            Pending Vendor
          </button>
          <button
            type="button"
            onClick={() => fillQuickCredentials("staff@reloop.org")}
            className="px-2.5 py-1 rounded bg-sage-100 hover:bg-sage-200 text-charcoal-800 font-mono text-[11px] transition-colors"
          >
            Staff
          </button>
          <button
            type="button"
            onClick={() => fillQuickCredentials("admin@reloop.org")}
            className="px-2.5 py-1 rounded bg-sage-100 hover:bg-sage-200 text-charcoal-800 font-mono text-[11px] transition-colors"
          >
            Admin
          </button>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4 p-8">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
