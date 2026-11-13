import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Sparkles, RefreshCw, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-offwhite flex flex-col justify-center items-center px-4 sm:px-6 py-16 text-center text-charcoal-900">
      <div className="max-w-md w-full space-y-6">
        {/* Visual Badge */}
        <div className="w-16 h-16 rounded-2xl bg-sage-100 text-forest-700 mx-auto flex items-center justify-center border border-sage-200 shadow-xs">
          <RefreshCw className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-display uppercase tracking-widest text-signal font-bold">
            404 — Circuit Not Found
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-charcoal-900">
            Lost in the Cycle?
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
            The resource you requested may have been recycled, routed to an alternative pathway, or does not exist.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link href="/">
            <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>
              Back to Overview
            </Button>
          </Link>
          <Link href="/ecoguide">
            <Button variant="outline" leftIcon={<Sparkles className="w-4 h-4 text-signal" />}>
              Ask EcoGuide
            </Button>
          </Link>
        </div>

        {/* Quick Links Strip */}
        <div className="pt-6 border-t border-sage-200">
          <span className="text-[11px] font-display uppercase tracking-wider text-charcoal-500 font-semibold block mb-3">
            Helpful Portals
          </span>
          <div className="flex flex-wrap justify-center gap-2 text-xs">
            <Link
              href="/give-ewaste"
              className="px-3 py-1.5 rounded-lg bg-white border border-sage-200 text-charcoal-800 hover:border-forest-600 hover:text-forest-700 transition-colors shadow-xs"
            >
              Give E-Waste
            </Link>
            <Link
              href="/store"
              className="px-3 py-1.5 rounded-lg bg-white border border-sage-200 text-charcoal-800 hover:border-forest-600 hover:text-forest-700 transition-colors shadow-xs"
            >
              Refurbished Store
            </Link>
            <Link
              href="/track"
              className="px-3 py-1.5 rounded-lg bg-white border border-sage-200 text-charcoal-800 hover:border-forest-600 hover:text-forest-700 transition-colors shadow-xs"
            >
              Track Pickup
            </Link>
            <Link
              href="/vendor-portal"
              className="px-3 py-1.5 rounded-lg bg-white border border-sage-200 text-charcoal-800 hover:border-forest-600 hover:text-forest-700 transition-colors shadow-xs"
            >
              Vendor Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

