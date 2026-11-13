"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Cpu,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  Building2,
  FileText,
  Truck,
  Wrench,
  AlertTriangle,
  Info,
} from "lucide-react";
import {
  Button,
  DemoBadge,
  CircuitMotif,
} from "@/components/ui";
import { getStoredBulkLots } from "@/lib/services/vendor";
import { BulkLot } from "@/types/database";

export default function VendorPortalPublicPage() {
  const [lots, setLots] = useState<BulkLot[]>([]);

  useEffect(() => {
    setLots(getStoredBulkLots().filter((l) => l.is_published));
  }, []);

  return (
    <div className="min-h-screen bg-offwhite py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Hero Section */}
        <div className="relative rounded-2xl bg-charcoal-900 text-white p-8 sm:p-14 overflow-hidden shadow-lg border border-charcoal-800">
          <CircuitMotif variant="corner" className="top-0 right-0 opacity-25" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-widest text-signal font-bold bg-charcoal-800 px-3 py-1 rounded-full border border-charcoal-700">
                B2B Bulk Component Recovery Pathway
              </span>
              <DemoBadge />
            </div>

            <h1 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight">
              Wholesale E-Waste Lots for Certified Repair &amp; Micro-Soldering Labs
            </h1>

            <p className="text-base sm:text-lg text-sage-200 font-display leading-relaxed">
              When consumer electronics are too damaged or uneconomical for retail refurbishment, ReLoop groups them into transparent, bench-diagnosed wholesale lots. Local repair technicians dismantle units themselves to recover OEM motherboards, display panels, sockets, and camera sensors.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link href="/login?role=vendor">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-signal text-charcoal-900 hover:bg-signal/90 font-bold border-none"
                  rightIcon={<ArrowRight className="w-5 h-5 text-charcoal-900" />}
                >
                  Access Vendor Console
                </Button>
              </Link>
              <Link href="/signup?role=vendor">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-white border-charcoal-700 hover:bg-charcoal-800"
                >
                  Register Business Entity
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Pillar Grid in Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-charcoal-800 relative z-10">
            <div className="flex items-start gap-3">
              <Cpu className="w-5 h-5 text-signal shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-display font-bold text-white">Diagnostic Bench Tested</h4>
                <p className="text-xs text-sage-300 mt-0.5">Every lot includes power-draw results and functional parts counts.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-signal shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-display font-bold text-white">Verified B2B Only</h4>
                <p className="text-xs text-sage-300 mt-0.5">Wholesale pricing locked to GST-registered businesses to protect trade margins.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-signal shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-display font-bold text-white">GST Invoices &amp; Manifests</h4>
                <p className="text-xs text-sage-300 mt-0.5">Compliant electronic custody transfer with official B2B tax invoicing.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pathway Comparison Card (Honest Distinction) */}
        <div className="bg-white rounded-xl border border-sage-200 p-6 sm:p-8 shadow-xs">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-mono uppercase tracking-wider text-forest-800 font-bold">
              Circular Integrity Guarantee
            </span>
            <h2 className="text-2xl font-display font-bold text-charcoal-900 mt-1">
              Two Separate Circular Marketplaces: Never Merged
            </h2>
            <p className="text-sm text-charcoal-600 mt-1">
              ReLoop strictly decouples consumer refurbished products from wholesale parts recovery to maintain transparency for both consumers and professional repair businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-forest-200 bg-forest-50/40 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-forest-800 uppercase px-2.5 py-0.5 rounded bg-forest-100">
                  Consumer Refurbished Store
                </span>
                <span className="text-xs font-display text-charcoal-500">For Retail Buyers</span>
              </div>
              <h3 className="text-lg font-display font-bold text-charcoal-900">
                100% Fully Working &amp; Certified
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Devices repaired, cleaned, and quality-approved with Grade A/B/C ratings, 90-day warranties, and individual packaging for consumers seeking affordable everyday technology.
              </p>
              <div className="pt-2">
                <Link href="/store" className="text-xs font-display font-bold text-forest-800 hover:underline inline-flex items-center gap-1">
                  Visit Retail Store <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-amber-300 bg-amber-50/40 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-900 uppercase px-2.5 py-0.5 rounded bg-amber-100">
                  Vendor Bulk Parts Portal
                </span>
                <span className="text-xs font-display text-charcoal-500">For Repair Shops</span>
              </div>
              <h3 className="text-lg font-display font-bold text-charcoal-900">
                Damaged Lots for Component Harvesting
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Sold as-is in bulk quantities with bench diagnostic notes. Certified repair shops salvage logic boards, microchips, power stages, and display assemblies for shop repairs.
              </p>
              <div className="pt-2">
                <Link href="/login?role=vendor" className="text-xs font-display font-bold text-amber-900 hover:underline inline-flex items-center gap-1">
                  Access Wholesale Lots <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Vendor Workflow */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-signal font-bold">
              Procurement Process
            </span>
            <h2 className="text-3xl font-display font-bold text-charcoal-900">
              How Vendor Onboarding &amp; Lot Procurement Works
            </h2>
            <p className="text-sm text-charcoal-600">
              Streamlined compliance for electronic repair technicians, micro-soldering labs, and parts recyclers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-lg bg-charcoal-900 text-signal flex items-center justify-center font-mono font-bold text-sm">
                01
              </div>
              <h3 className="text-base font-display font-bold text-charcoal-900">
                Business Registration
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Submit GSTIN, trade license, or micro-enterprise certificate. Admin review validates repair business credentials within 24 hours.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-lg bg-charcoal-900 text-signal flex items-center justify-center font-mono font-bold text-sm">
                02
              </div>
              <h3 className="text-base font-display font-bold text-charcoal-900">
                Inspect Diagnostic Notes
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Review high-res photos, damage breakdown, and bench assessment logs itemizing recoverable chips and sub-assemblies.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-lg bg-charcoal-900 text-signal flex items-center justify-center font-mono font-bold text-sm">
                03
              </div>
              <h3 className="text-base font-display font-bold text-charcoal-900">
                Quotation or Instant PO
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Place direct orders at published wholesale rates, or submit custom volume quotation requests with custom delivery notes.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-lg bg-charcoal-900 text-signal flex items-center justify-center font-mono font-bold text-sm">
                04
              </div>
              <h3 className="text-base font-display font-bold text-charcoal-900">
                Dispatch &amp; Tax Invoicing
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Upon order confirmation, inventory is decremented transactionally. ReLoop issues GST-compliant B2B invoices with tracking.
              </p>
            </div>
          </div>
        </div>

        {/* Sample Lots Catalog Preview */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-sage-200 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-forest-800 font-bold">
                Live Inventory Preview
              </span>
              <h2 className="text-2xl font-display font-bold text-charcoal-900 mt-0.5">
                Current Wholesale Lots in Central Facility
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-md">
                <Lock className="w-3.5 h-3.5 text-amber-700" />
                Wholesale Prices Protected
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lots.map((lot) => (
              <div
                key={lot.id}
                className="bg-white rounded-xl border border-sage-200 overflow-hidden shadow-xs hover:border-sage-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image & Lot Header */}
                  <div className="relative h-48 bg-sage-100 border-b border-sage-200">
                    <Image
                      src={
                        lot.images?.[0] ||
                        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80"
                      }
                      alt={lot.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-charcoal-900 text-white px-2.5 py-1 rounded shadow-xs">
                        {lot.lot_number}
                      </span>
                      <span className="font-mono text-xs font-semibold bg-white/90 backdrop-blur-xs text-charcoal-800 px-2.5 py-1 rounded border border-sage-200 shadow-xs">
                        {lot.available_units} / {lot.total_units} Units Available
                      </span>
                    </div>
                  </div>

                  {/* Lot Details */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-display font-bold text-lg text-charcoal-900">
                        {lot.title}
                      </h3>
                      <p className="text-xs text-charcoal-600 mt-1 line-clamp-2">
                        {lot.condition_summary}
                      </p>
                    </div>

                    {/* Salvageable Components */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-charcoal-500 font-bold block">
                        Bench-Verified Salvageable Parts:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {lot.salvageable_components.map((part, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-mono bg-sage-100 text-charcoal-800 px-2 py-0.5 rounded border border-sage-200"
                          >
                            ✓ {part}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Locked Pricing & CTA Footer */}
                <div className="p-6 bg-sage-50/60 border-t border-sage-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs text-charcoal-600">
                    <div className="w-8 h-8 rounded-full bg-white border border-sage-200 flex items-center justify-center text-charcoal-500 shrink-0">
                      <Lock className="w-4 h-4 text-amber-700" />
                    </div>
                    <div>
                      <span className="font-mono font-bold text-charcoal-900 block">
                        Wholesale Rate: [Locked]
                      </span>
                      <span className="text-[11px] text-charcoal-500">
                        Min. Purchase: {lot.min_purchase_qty} Unit
                      </span>
                    </div>
                  </div>

                  <Link href="/login?role=vendor" className="w-full sm:w-auto">
                    <Button variant="primary" size="sm" className="w-full justify-center">
                      Sign In to Unlock
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Registration CTA */}
        <div className="bg-sage-100 rounded-2xl border border-sage-300 p-8 sm:p-10 text-center space-y-4 max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-xl bg-forest-700 text-white flex items-center justify-center mx-auto shadow-xs">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-display font-bold text-charcoal-900">
            Are You a Registered Electronics Repair Facility?
          </h3>
          <p className="text-sm text-charcoal-600 max-w-lg mx-auto">
            Join ReLoop&apos;s verified component recovery network in Bengaluru and across India. Access reliable OEM parts, reduce repair turnaround times, and keep raw minerals in productive circulation.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link href="/signup?role=vendor">
              <Button variant="primary" size="md">
                Register as Verified Vendor
              </Button>
            </Link>
            <Link href="/login?role=vendor">
              <Button variant="outline" size="md">
                Demo Vendor Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
