"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import { Button, Input, useToast, DemoBadge } from "@/components/ui";

export default function LoginPage() {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.info(
        "Phase 2 Auth Incoming",
        "Full Supabase Auth & role-based middleware redirects active in Phase 2."
      );
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-offwhite">
      {/* Brand Panel (Split Screen) */}
      <div className="hidden md:flex md:w-1/2 bg-forest-900 text-white p-12 flex-col justify-between border-r border-forest-800 relative overflow-hidden">
        <div className="space-y-4 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-forest-700 flex items-center justify-center text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              ReLoop
            </span>
          </Link>
          <div className="pt-8">
            <DemoBadge />
          </div>
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-white tracking-tight leading-snug">
            Circular Electronics. <br />
            Audited &amp; Verified.
          </h2>
          <p className="text-xs sm:text-sm text-sage-200/80 max-w-md leading-relaxed">
            Sign in to track your e-waste requests, inspect device outcomes, manage store purchases,
            or access wholesale bulk lots.
          </p>
        </div>

        <div className="pt-8 border-t border-white/10 text-xs text-sage-300 space-y-2">
          <p className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-signal" />
            <span>Role-Based Access: Customer · Vendor · Staff · Admin</span>
          </p>
        </div>
      </div>

      {/* Form Area */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12">
        <div className="w-full max-w-md mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="text-xs text-charcoal-500 hover:text-forest-700 inline-flex items-center gap-1 font-display"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to home</span>
            </Link>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-display font-bold text-charcoal-900">
              Sign In to ReLoop
            </h1>
            <p className="text-xs text-charcoal-500">
              Enter your credentials to access your dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@reloop.org"
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full justify-center"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Sign In
            </Button>
          </form>

          <div className="p-3.5 rounded-lg bg-sage-50 border border-sage-200 text-xs text-charcoal-600 space-y-1">
            <p className="font-display font-semibold text-charcoal-800">
              Phase 2 Note (Auth &amp; Roles)
            </p>
            <p className="text-[11px] leading-relaxed">
              Full role-based authentication (`customer`, `vendor`, `collection_staff`, `admin`)
              with Supabase Auth and route guard middleware will be implemented in Phase 2.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
