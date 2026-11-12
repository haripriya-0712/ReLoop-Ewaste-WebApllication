"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cpu } from "lucide-react";
import { Button, DemoBadge } from "@/components/ui";

export default function VendorPortalPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="flex items-center justify-between border-b border-sage-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display uppercase tracking-widest text-signal font-bold">
              B2B Component Recovery
            </span>
            <DemoBadge />
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900">
            Bulk Parts &amp; Vendor Portal
          </h1>
          <p className="text-sm text-charcoal-600 mt-1 max-w-xl">
            A separate marketplace for verified repair businesses and component recovery specialists.
            Browse lots, request quotations, and track orders. Scheduled in Phase 10.
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Overview
          </Button>
        </Link>
      </div>

      <div className="rounded-xl border border-dashed border-sage-300 bg-amber-50/40 p-12 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-amber-100 text-charcoal-900 mx-auto flex items-center justify-center">
          <Cpu className="w-6 h-6 text-signal" />
        </div>
        <h3 className="text-lg font-display font-bold text-charcoal-900">
          Vendor Marketplace &amp; Quotation Engine (Phase 10)
        </h3>
        <p className="text-xs sm:text-sm text-charcoal-600 max-w-md mx-auto">
          Requires business verification (GST/registration), prevents overselling with
          atomic transactions, and generates B2B purchase invoices.
        </p>
      </div>
    </div>
  );
}

