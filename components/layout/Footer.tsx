"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles, Heart } from "lucide-react";
import { CircuitMotif } from "@/components/ui/CircuitMotif";

export function Footer() {
  return (
    <footer className="relative bg-forest-900 text-white overflow-hidden border-t border-forest-800">
      {/* Decorative Circuit Motifs */}
      <div className="absolute top-0 right-0 pointer-events-none text-sage-300">
        <CircuitMotif variant="corner" strokeColor="#A9C2AE" />
      </div>
      <div className="absolute bottom-0 left-10 pointer-events-none text-sage-300">
        <CircuitMotif variant="trace" strokeColor="#A9C2AE" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand & Manifesto Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-forest-700 flex items-center justify-center text-white border border-forest-600">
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
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight text-white leading-none">
                  ReLoop
                </span>
                <span className="text-[10px] font-display uppercase tracking-widest text-sage-300 font-semibold mt-1">
                  Renewed. Reimagined.
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-sage-200/80 leading-relaxed max-w-sm">
              A circular electronics platform. We inspect every device individually and
              route it into one of three dedicated pathways: Refurbishment for consumers,
              Bulk Parts for repair technicians, or Responsible Recycling for zero-landfill
              processing.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-signal font-mono font-medium bg-forest-800/80 px-2.5 py-1 rounded-md border border-signal/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Individually Inspected Units</span>
              </span>
            </div>
          </div>

          {/* Navigation Column 1: Three Pathways */}
          <div>
            <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-sage-300 mb-4">
              Circularity Pathways
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/store"
                  className="text-sage-100 hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <span>Refurbished Store</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/vendor-portal"
                  className="text-sage-100 hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <span>Bulk Parts Recovery</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/about#recycling"
                  className="text-sage-100 hover:text-white transition-colors"
                >
                  Responsible Recycling
                </Link>
              </li>
              <li>
                <Link
                  href="/ecoguide"
                  className="text-sage-100 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Ask EcoGuide AI</span>
                  <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-forest-800 text-signal">
                    Free
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Column 2: User Services */}
          <div>
            <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-sage-300 mb-4">
              Services & Tracking
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/give-ewaste"
                  className="text-sage-100 hover:text-white transition-colors"
                >
                  Schedule E-Waste Pickup
                </Link>
              </li>
              <li>
                <Link
                  href="/track"
                  className="text-sage-100 hover:text-white transition-colors"
                >
                  Track Pickup Status
                </Link>
              </li>
              <li>
                <Link
                  href="/vendor-portal"
                  className="text-sage-100 hover:text-white transition-colors"
                >
                  Vendor Partner Verification
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sage-100 hover:text-white transition-colors"
                >
                  Contact & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Column 3: Portals & Access */}
          <div>
            <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-sage-300 mb-4">
              Portals
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/customer/dashboard"
                  className="text-sage-100 hover:text-white transition-colors"
                >
                  Customer Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/vendor/dashboard"
                  className="text-sage-100 hover:text-white transition-colors"
                >
                  Vendor Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/staff/dashboard"
                  className="text-sage-100 hover:text-white transition-colors"
                >
                  Collection Staff
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/dashboard"
                  className="text-sage-100 hover:text-white transition-colors text-signal/90"
                >
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Strict Compliance Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sage-300/70">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} ReLoop Technologies. All rights reserved.</span>
            <span className="hidden sm:inline">·</span>
            <span className="font-mono text-[11px] text-sage-400">
              Demo Mode Active — Payments & transactions run in test environment
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <Link href="/about" className="hover:text-white transition-colors">
              Process Integrity
            </Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

