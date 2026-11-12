"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Button, DemoBadge } from "@/components/ui";

export default function GiveEwastePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="flex items-center justify-between border-b border-sage-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
              Doorstep Collection
            </span>
            <DemoBadge />
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900">
            Give E-Waste
          </h1>
          <p className="text-sm text-charcoal-600 mt-1 max-w-xl">
            Submit your unwanted electronics for certified individual inspection. Choose to sell
            or donate freely. Multi-step request engine scheduled in Phase 4.
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Overview
          </Button>
        </Link>
      </div>

      <div className="rounded-xl border border-dashed border-sage-300 bg-sage-50/60 p-12 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-sage-200 text-forest-800 mx-auto flex items-center justify-center">
          <Sparkles className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-display font-bold text-charcoal-900">
          Customer Submission Engine (Phase 4)
        </h3>
        <p className="text-xs sm:text-sm text-charcoal-600 max-w-md mx-auto">
          Features multi-device intake, multi-photo file dropzone with remove preview,
          address selection, time-slot scheduling, and clear disclosure that final offers
          are determined post-inspection.
        </p>
      </div>
    </div>
  );
}

