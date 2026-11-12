"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, MessageSquare } from "lucide-react";
import { Button, DemoBadge } from "@/components/ui";

export default function EcoGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-8">
      <div className="flex items-center justify-between border-b border-sage-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display uppercase tracking-widest text-signal font-bold">
              AI Assistant
            </span>
            <DemoBadge />
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900">
            Ask EcoGuide
          </h1>
          <p className="text-sm text-charcoal-600 mt-1 max-w-xl">
            Practical, step-by-step guidance on safe e-waste disposal, data wiping, and battery hazards.
            Full streaming LLM backend releasing in Phase 13.
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Overview
          </Button>
        </Link>
      </div>

      <div className="rounded-xl border border-dashed border-sage-300 bg-sage-50/60 p-12 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-forest-100 text-forest-700 mx-auto flex items-center justify-center">
          <MessageSquare className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-display font-bold text-charcoal-900">
          EcoGuide AI Assistant (Phase 13)
        </h3>
        <p className="text-xs sm:text-sm text-charcoal-600 max-w-md mx-auto">
          Built with streaming responses, markdown rendering, contextual CTAs to schedule pickups,
          safety advice for lithium-ion batteries, and zero fabricated statistics.
        </p>
      </div>
    </div>
  );
}

