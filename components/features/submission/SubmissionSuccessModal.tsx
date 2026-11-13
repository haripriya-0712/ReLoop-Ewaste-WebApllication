"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Copy, Check, Truck, Search, ShieldCheck } from "lucide-react";
import { Modal, Button, DemoBadge, CircuitMotif } from "@/components/ui";

export interface SubmissionSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  referenceNo: string;
  itemCount: number;
  scheduledDate: string;
  timeSlot: string;
  submissionType: "sell" | "donate";
}

export function SubmissionSuccessModal({
  isOpen,
  onClose,
  referenceNo,
  itemCount,
  scheduledDate,
  timeSlot,
  submissionType,
}: SubmissionSuccessModalProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(referenceNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title=""
      maxWidth="lg"
    >
      <div className="text-center space-y-6 pt-2 pb-2 relative">
        <CircuitMotif variant="chip" className="opacity-10 pointer-events-none" />

        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-forest-50 border-2 border-forest-600/30 text-forest-700 mx-auto flex items-center justify-center shadow-xs">
          <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-forest-700 font-bold bg-sage-100 px-2.5 py-0.5 rounded-full border border-sage-200">
              Pickup Request Dispatched
            </span>
            <DemoBadge />
          </div>
          <h3 className="text-2xl font-display font-bold text-charcoal-900">
            Intake Manifest Registered Successfully
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-600 max-w-md mx-auto">
            Your {itemCount} device{itemCount > 1 ? "s have" : " has"} been registered for certified doorstep collection.
          </p>
        </div>

        {/* Reference ID Pill */}
        <div className="bg-sage-50 border border-sage-300 rounded-xl p-4 max-w-sm mx-auto">
          <span className="text-[11px] font-mono text-charcoal-500 uppercase tracking-wider block mb-1">
            Pickup Reference Number
          </span>
          <div className="flex items-center justify-center gap-3">
            <span className="font-mono text-xl font-bold text-forest-900 tracking-wider">
              {referenceNo}
            </span>
            <button
              onClick={handleCopy}
              className="text-charcoal-500 hover:text-forest-700 p-1.5 rounded-md hover:bg-white transition-colors"
              title="Copy Reference"
            >
              {copied ? <Check className="w-4 h-4 text-forest-700" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Logistics Summary Info */}
        <div className="grid grid-cols-2 gap-3 text-left max-w-md mx-auto text-xs bg-white border border-sage-200 rounded-lg p-3.5">
          <div>
            <span className="text-[10px] text-charcoal-400 font-mono uppercase block">Scheduled Date</span>
            <span className="font-semibold text-charcoal-800">{scheduledDate}</span>
          </div>
          <div>
            <span className="text-[10px] text-charcoal-400 font-mono uppercase block">Time Slot</span>
            <span className="font-semibold text-charcoal-800">{timeSlot.split(" ")[0]}</span>
          </div>
          <div className="col-span-2 pt-2 border-t border-sage-100">
            <span className="text-[10px] text-charcoal-400 font-mono uppercase block">Pathway Registered</span>
            <span className="font-semibold text-forest-800">
              {submissionType === "sell"
                ? "Sell to ReLoop (Post-inspection hardware valuation)"
                : "Free Responsible Donation (Certified Zero-Landfill)"}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link href={`/track?ref=${referenceNo}`} className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
              leftIcon={<Search className="w-4 h-4" />}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Track This Pickup Now
            </Button>
          </Link>
          <Link href="/customer/dashboard" className="w-full sm:w-auto">
            <Button variant="outline" size="md" className="w-full sm:w-auto">
              Go to Customer Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </Modal>
  );
}

