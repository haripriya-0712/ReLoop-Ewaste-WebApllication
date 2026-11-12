"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Sparkles,
  ArrowRight,
  UserCheck,
  Building2,
  Truck,
  ShieldAlert,
} from "lucide-react";
import { CircuitMotif } from "@/components/ui/CircuitMotif";
import { DemoBadge } from "@/components/ui/StatusPill";
import { loginAsDemoRole } from "@/lib/services/auth";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [switchingRole, setSwitchingRole] = useState<string | null>(null);

  const handleDemoSwitch = async (roleKey: string) => {
    setSwitchingRole(roleKey);
    const res = await loginAsDemoRole(roleKey);
    if (res.success && res.redirectPath) {
      router.push(res.redirectPath);
      router.refresh();
    }
    setSwitchingRole(null);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-offwhite text-charcoal-900">
      {/* Editorial Left Brand Panel */}
      <div className="lg:w-5/12 bg-forest-900 text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-forest-800 relative overflow-hidden">
        {/* Subtle decorative circuit traces */}
        <div className="absolute -top-10 -right-10 pointer-events-none text-sage-300">
          <CircuitMotif variant="corner" strokeColor="#A9C2AE" />
        </div>
        <div className="absolute bottom-10 right-4 pointer-events-none text-sage-300">
          <CircuitMotif variant="chip" strokeColor="#A9C2AE" />
        </div>

        <div className="relative z-10 space-y-6">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-forest-700 flex items-center justify-center text-white shadow-sm border border-forest-600 transition-transform group-hover:scale-105">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-bold text-xl tracking-tight text-white leading-none">
                ReLoop
              </span>
              <span className="text-[10px] font-display uppercase tracking-widest text-sage-300 font-semibold mt-1">
                Circular Electronics
              </span>
            </div>
          </Link>

          <div className="pt-4">
            <DemoBadge />
          </div>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-snug">
            Circular Electronics. <br />
            Audited &amp; Verified.
          </h2>

          <p className="text-xs sm:text-sm text-sage-200/80 leading-relaxed max-w-sm">
            Every device collected is inspected individually and routed into
            one of three pathways: Refurbishment, Bulk Parts Recovery, or Responsible
            Recycling.
          </p>

          {/* 1-Click Demo Role Switcher (Evaluation & Testing Assistant) */}
          <div className="pt-6 border-t border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-display uppercase tracking-wider text-sage-300 font-bold">
                1-Click Role Testing Switcher
              </span>
              <span className="text-[10px] font-mono text-signal">Instant Access</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleDemoSwitch("customer@reloop.org")}
                disabled={!!switchingRole}
                className="p-2.5 rounded-lg border border-white/15 bg-forest-800/60 hover:bg-forest-700/80 text-left transition-colors flex items-center gap-2 group"
              >
                <UserCheck className="w-4 h-4 text-sage-300 group-hover:text-white" />
                <div>
                  <div className="font-display font-semibold text-white">Customer</div>
                  <div className="text-[10px] text-sage-300/70">Submissions &amp; Orders</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSwitch("vendor@reloop.org")}
                disabled={!!switchingRole}
                className="p-2.5 rounded-lg border border-white/15 bg-forest-800/60 hover:bg-forest-700/80 text-left transition-colors flex items-center gap-2 group"
              >
                <Building2 className="w-4 h-4 text-signal group-hover:text-white" />
                <div>
                  <div className="font-display font-semibold text-white">Verified Vendor</div>
                  <div className="text-[10px] text-sage-300/70">Wholesale Bulk Lots</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSwitch("unverified@reloop.org")}
                disabled={!!switchingRole}
                className="p-2.5 rounded-lg border border-white/15 bg-forest-800/60 hover:bg-forest-700/80 text-left transition-colors flex items-center gap-2 group"
              >
                <ShieldAlert className="w-4 h-4 text-amber-400 group-hover:text-white" />
                <div>
                  <div className="font-display font-semibold text-white">Pending Vendor</div>
                  <div className="text-[10px] text-sage-300/70">Verification Gate</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSwitch("staff@reloop.org")}
                disabled={!!switchingRole}
                className="p-2.5 rounded-lg border border-white/15 bg-forest-800/60 hover:bg-forest-700/80 text-left transition-colors flex items-center gap-2 group"
              >
                <Truck className="w-4 h-4 text-sage-300 group-hover:text-white" />
                <div>
                  <div className="font-display font-semibold text-white">Collection Staff</div>
                  <div className="text-[10px] text-sage-300/70">Doorstep Pickups</div>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleDemoSwitch("admin@reloop.org")}
              disabled={!!switchingRole}
              className="w-full p-2.5 rounded-lg border border-signal/30 bg-forest-800/90 hover:bg-forest-700 text-left transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-signal" />
                <div>
                  <div className="font-display font-semibold text-white">Admin Console</div>
                  <div className="text-[10px] text-sage-300/70">Full Facility Control &amp; RLS</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-signal group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Footer info in brand panel */}
        <div className="pt-8 border-t border-white/10 text-xs text-sage-300/70 space-y-1 relative z-10">
          <p>© {new Date().getFullYear()} ReLoop Technologies</p>
          <p className="text-[11px] font-mono">
            Role-Based Route Guards Active in Next.js Middleware
          </p>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-10 lg:px-16 py-12">
        <div className="w-full max-w-lg mx-auto">{children}</div>
      </div>
    </div>
  );
}

