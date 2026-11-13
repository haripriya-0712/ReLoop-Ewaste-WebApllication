"use client";

import React from "react";
import { DollarSign, HeartHandshake, ShieldCheck, AlertCircle, Sparkles, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { SubmissionType } from "@/types/database";

export interface PathwayChoiceStepProps {
  submissionType: SubmissionType;
  onChange: (type: SubmissionType) => void;
}

export function PathwayChoiceStep({ submissionType, onChange }: PathwayChoiceStepProps) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-display font-bold text-charcoal-900">
          Step 2: Pathway Selection
        </h3>
        <p className="text-sm text-charcoal-600 mt-1">
          Select whether you wish to sell your eligible devices to ReLoop or contribute them as a zero-landfill donation.
        </p>
      </div>

      {/* Pathway Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sell Card */}
        <div
          onClick={() => onChange("sell")}
          className={cn(
            "relative p-6 sm:p-7 rounded-xl border-2 cursor-pointer transition-all duration-200 text-left bg-white",
            submissionType === "sell"
              ? "border-forest-700 ring-2 ring-forest-700/10 shadow-sm"
              : "border-sage-200 hover:border-sage-400 opacity-90 hover:opacity-100"
          )}
        >
          <div className="flex items-start justify-between">
            <div
              className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                submissionType === "sell"
                  ? "bg-forest-700 text-white"
                  : "bg-sage-100 text-forest-800"
              )}
            >
              <DollarSign className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div
              className={cn(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                submissionType === "sell"
                  ? "border-forest-700 bg-forest-700"
                  : "border-sage-300 bg-white"
              )}
            >
              {submissionType === "sell" && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <div className="flex items-center gap-2">
              <h4 className="font-display font-bold text-lg text-charcoal-900">
                Sell to ReLoop
              </h4>
              <span className="text-[10px] font-mono uppercase tracking-wider bg-forest-50 text-forest-700 font-bold px-2 py-0.5 rounded border border-forest-200">
                Fair Valuation
              </span>
            </div>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              For functional, repairable, or component-rich devices. Receive a verified monetary offer following certified hardware diagnostics.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-sage-100 space-y-2 text-xs text-charcoal-700">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600" />
              <span>Diagnostic bench assessment by hardware engineers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600" />
              <span>Full payout via IMPS / UPI upon offer acceptance</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600" />
              <span>Free device return if you choose to decline our offer</span>
            </div>
          </div>
        </div>

        {/* Free Donation Card */}
        <div
          onClick={() => onChange("donate")}
          className={cn(
            "relative p-6 sm:p-7 rounded-xl border-2 cursor-pointer transition-all duration-200 text-left bg-white",
            submissionType === "donate"
              ? "border-forest-700 ring-2 ring-forest-700/10 shadow-sm"
              : "border-sage-200 hover:border-sage-400 opacity-90 hover:opacity-100"
          )}
        >
          <div className="flex items-start justify-between">
            <div
              className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                submissionType === "donate"
                  ? "bg-forest-700 text-white"
                  : "bg-sage-100 text-forest-800"
              )}
            >
              <HeartHandshake className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div
              className={cn(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                submissionType === "donate"
                  ? "border-forest-700 bg-forest-700"
                  : "border-sage-300 bg-white"
              )}
            >
              {submissionType === "donate" && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <div className="flex items-center gap-2">
              <h4 className="font-display font-bold text-lg text-charcoal-900">
                Free Responsible Donation
              </h4>
              <span className="text-[10px] font-mono uppercase tracking-wider bg-sage-100 text-forest-900 font-bold px-2 py-0.5 rounded border border-sage-200">
                Zero Landfill
              </span>
            </div>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              Ideal for broken, obsolete, heavy peripherals, or damaged electronics. We guarantee safe disposal or community reuse with zero landfill contribution.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-sage-100 space-y-2 text-xs text-charcoal-700">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600" />
              <span>Compliant certified recycling through R2/e-Stewards partners</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600" />
              <span>Hazardous component neutrality (lead, mercury, cadmium isolation)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600" />
              <span>Official digital certificate of certified recycling issued</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Honesty & Valuation Disclosure Box */}
      <div className="bg-sage-50 border border-sage-300 rounded-xl p-5 sm:p-6 text-charcoal-800 space-y-2">
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-lg bg-signal/20 text-charcoal-900 flex items-center justify-center shrink-0 mt-0.5">
            <AlertCircle className="w-4 h-4 text-forest-900" />
          </div>
          <div>
            <h5 className="font-display font-bold text-sm text-charcoal-900">
              Honest Valuation Transparency Notice
            </h5>
            <p className="text-xs text-charcoal-600 mt-1 leading-relaxed">
              Unlike algorithmic instant-quote portals, ReLoop does not generate misleading automated instant prices. Every electronics unit has nuanced component health, motherboard viability, and cosmetic conditions. Your binding price offer is calculated <strong>after physical inspection</strong> on our diagnostic test bench. You retain complete freedom to accept the offer or request your device back with zero hassle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

