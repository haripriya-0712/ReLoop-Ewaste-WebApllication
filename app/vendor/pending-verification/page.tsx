"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Clock,
  ShieldAlert,
  Building,
  FileCheck,
  Phone,
  Mail,
  LogOut,
  ArrowRight,
} from "lucide-react";
import { Button, StatusPill, DemoBadge, DataCard } from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";

export default function PendingVerificationPage() {
  const [user, setUser] = useState<AuthSessionUser | null>(null);

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
  }, []);

  return (
    <div className="min-h-screen bg-offwhite py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
      <div className="max-w-xl w-full space-y-6 text-left">
        {/* Header Branding */}
        <div className="flex items-center justify-between border-b border-sage-200 pb-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-forest-700 flex items-center justify-center text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
            </div>
            <span className="font-display font-bold text-lg text-forest-900">ReLoop</span>
          </Link>
          <DemoBadge />
        </div>

        {/* Verification Status Card */}
        <DataCard className="space-y-6 p-8 border-amber-300/80 bg-white shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 stroke-[2]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-display font-bold text-charcoal-900">
                  Verification Pending
                </h1>
                <StatusPill variant="warning" size="sm">
                  Under Review
                </StatusPill>
              </div>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-1 leading-relaxed">
                Your vendor application has been recorded. To prevent informal e-waste dumping and
                comply with environmental laws, our compliance team verifies every business registration
                number (GST/Udyam) before bulk lot access is granted.
              </p>
            </div>
          </div>

          {/* Submitted credentials details */}
          <div className="p-4 rounded-lg bg-sage-50 border border-sage-200 space-y-2.5 text-xs">
            <span className="text-[11px] font-display font-bold uppercase tracking-wider text-charcoal-500">
              Submitted Application Record:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-charcoal-800">
              <div>
                <span className="text-charcoal-500 block">Business Entity:</span>
                <span className="font-semibold">{user?.fullName || "Apex Spares Ltd"}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Contact Email:</span>
                <span className="font-mono">{user?.email || "unverified@reloop.org"}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Registration Code:</span>
                <span className="font-mono">GST-PENDING-AUDIT</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Expected Turnaround:</span>
                <span className="font-semibold text-forest-700">1 – 2 Business Days</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <Link href="/contact" className="text-forest-700 hover:underline font-medium">
              Need assistance? Contact our compliance desk
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={() => signOut()}
              leftIcon={<LogOut className="w-3.5 h-3.5" />}
            >
              Sign Out
            </Button>
          </div>
        </DataCard>
      </div>
    </div>
  );
}

