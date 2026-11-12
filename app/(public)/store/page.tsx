"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Button, StatusPill, DemoBadge } from "@/components/ui";

export default function StorePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="flex items-center justify-between border-b border-sage-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
              Consumer Electronics
            </span>
            <DemoBadge />
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900">
            Refurbished Products Store
          </h1>
          <p className="text-sm text-charcoal-600 mt-1 max-w-xl">
            Inspected, repaired with genuine parts, quality-tested, and backed by warranty.
            Full catalog, search, and checkout releasing in Phase 9.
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
          <ShoppingBag className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-display font-bold text-charcoal-900">
          Refurbished Store Module
        </h3>
        <p className="text-xs sm:text-sm text-charcoal-600 max-w-md mx-auto">
          Built with category filters, condition grade chips, refurbishment histories,
          cart drawer, and test payments in accordance with Section 5.2.
        </p>
      </div>
    </div>
  );
}

