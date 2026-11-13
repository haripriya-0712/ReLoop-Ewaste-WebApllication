"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  BarChart3,
  Scale,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Recycle,
  Sparkles,
  Download,
  Printer,
  Calendar,
  Layers,
  ArrowRight,
  DollarSign,
  PieChart,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  DataCard,
  StatCard,
  StatusPill,
  DemoBadge,
  useToast,
} from "@/components/ui";
import { getAdminNavItems } from "@/components/features/admin/adminNav";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import { getStoredTransactions } from "@/lib/services/payments";
import { getStoredRecyclingRecords } from "@/lib/services/recycling";
import { getStoredBulkLots } from "@/lib/services/vendor";

export default function AdminReportsPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [timeRange, setTimeRange] = useState<"quarter" | "month" | "year">("quarter");

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
  }, []);

  const handleExportCSV = () => {
    toast.success(
      "Report Generated",
      "Circular mass-balance ledger exported to CSV with verified zero-landfill certificates."
    );
  };

  const navItems = getAdminNavItems(2, 1);

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Platform Administrator"
      roleBadgeVariant="forest"
      user={{
        name: user?.fullName || "Dr. Vikram Seth",
        email: user?.email || "admin@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Admin Console", href: "/admin/dashboard" },
        { label: "Circular Reports & ESG Analytics" },
      ]}
    >
      <div className="space-y-8 text-left">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider text-forest-800 font-bold">
                Audited Mass Balance &amp; Material Recovery
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900">
              Circular Performance Reports &amp; Analytics
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl font-display">
              Verifiable electronic mass-balance accounting tracking hardware through all 3 pathways: Refurbishment, Component Recovery, and Smelting.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="md"
              leftIcon={<Printer className="w-4 h-4" />}
              onClick={() => {
                if (typeof window !== "undefined") window.print();
              }}
            >
              Print Report
            </Button>
            <Button
              variant="primary"
              size="md"
              leftIcon={<Download className="w-4 h-4" />}
              onClick={handleExportCSV}
            >
              Export ESG Ledger (CSV)
            </Button>
          </div>
        </div>

        {/* Top Highlight Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total E-Waste Processed"
            value="1,428.5 kg"
            sublabel="Audited intake across all hubs"
            icon={<Scale className="w-4 h-4 text-forest-700" />}
            isDemo={true}
          />
          <StatCard
            label="Zero-Landfill Diversion"
            value="100.0%"
            sublabel="CPCB Notification 2022 Verified"
            icon={<ShieldCheck className="w-4 h-4 text-emerald-600" />}
            isDemo={true}
          />
          <StatCard
            label="Refurbishment Yield Rate"
            value="48.6%"
            sublabel="Reconditioned for retail store"
            icon={<TrendingUp className="w-4 h-4 text-signal" />}
            isDemo={true}
          />
          <StatCard
            label="Net Operating Margin"
            value="₹23,623"
            sublabel="Surplus reinvested into logistics"
            icon={<DollarSign className="w-4 h-4 text-charcoal-900" />}
            isDemo={true}
          />
        </div>

        {/* SECTION 1: THREE PATHWAYS MASS-BALANCE LEDGER */}
        <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sage-200 pb-4">
            <div>
              <h2 className="text-lg font-display font-bold text-charcoal-900">
                1. Three Pathways Mass-Balance Allocation
              </h2>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Every inspected device is routed into exactly one physical outcome. No device is unaccounted for.
              </p>
            </div>
            <span className="text-xs font-mono bg-sage-100 text-charcoal-700 px-2.5 py-1 rounded">
              Period: Q4 2026 (Live)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pathway 1 */}
            <div className="rounded-xl border border-forest-200 bg-forest-50/50 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-forest-800 uppercase px-2 py-0.5 rounded bg-forest-100">
                  Pathway 1
                </span>
                <span className="font-mono text-sm font-bold text-forest-900">48.6%</span>
              </div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Refurbished Consumer Store
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                694.2 kg (124 units) repaired, bench-tested Grade A/B/C, and sold to consumers with 90-day warranties.
              </p>
              <div className="pt-2 border-t border-forest-100 text-[11px] font-mono text-forest-900 space-y-1">
                <div>• Average Selling Price: ₹18,400</div>
                <div>• Average Replacement Parts Cost: ₹1,850</div>
              </div>
            </div>

            {/* Pathway 2 */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-900 uppercase px-2 py-0.5 rounded bg-amber-100">
                  Pathway 2
                </span>
                <span className="font-mono text-sm font-bold text-amber-900">24.1%</span>
              </div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Bulk Parts Recovery (Repair Shops)
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                344.3 kg (58 units) damaged beyond economical consumer repair, grouped into wholesale lots for verified micro-soldering labs.
              </p>
              <div className="pt-2 border-t border-amber-100 text-[11px] font-mono text-amber-900 space-y-1">
                <div>• 4 Wholesale Lots Published</div>
                <div>• 28 Motherboards &amp; 16 Screens Harvested</div>
              </div>
            </div>

            {/* Pathway 3 */}
            <div className="rounded-xl border border-sage-300 bg-sage-50/70 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-charcoal-800 uppercase px-2 py-0.5 rounded bg-sage-200">
                  Pathway 3
                </span>
                <span className="font-mono text-sm font-bold text-charcoal-900">27.3%</span>
              </div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Responsible Smelting &amp; Refining
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                390.0 kg (320 items/cells) with no functional reuse dispatched under hazardous manifest to CPCB smelters.
              </p>
              <div className="pt-2 border-t border-sage-200 text-[11px] font-mono text-charcoal-700 space-y-1">
                <div>• 3 Manifests Dispatched</div>
                <div>• 100% Zero-Landfill Slag Vitrification</div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: RECOVERED COMMODITY & PRECIOUS METALS */}
        <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-display font-bold text-charcoal-900">
              2. Certified Downstream Metal Recovery Yields
            </h2>
            <p className="text-xs text-charcoal-600 mt-0.5">
              Refined by accredited hydrometallurgical and smelting refineries under ISO 14001:2015 audit trails.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-sage-50 border border-sage-200 text-center space-y-1">
              <span className="text-[11px] font-mono uppercase text-charcoal-500 font-bold block">
                Refined Copper (Cu)
              </span>
              <strong className="text-2xl font-mono font-bold text-forest-900 block">
                184.2 kg
              </strong>
              <span className="text-[10px] text-charcoal-500">From PCB traces &amp; power coils</span>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-center space-y-1">
              <span className="text-[11px] font-mono uppercase text-amber-800 font-bold block">
                Fine Gold (Au 99.9%)
              </span>
              <strong className="text-2xl font-mono font-bold text-amber-900 block">
                146.4 g
              </strong>
              <span className="text-[10px] text-amber-700">From IC bond wires &amp; pin plating</span>
            </div>

            <div className="p-4 rounded-xl bg-sage-50 border border-sage-200 text-center space-y-1">
              <span className="text-[11px] font-mono uppercase text-charcoal-500 font-bold block">
                Pure Silver (Ag)
              </span>
              <strong className="text-2xl font-mono font-bold text-charcoal-900 block">
                582.0 g
              </strong>
              <span className="text-[10px] text-charcoal-500">From soldering alloys &amp; contacts</span>
            </div>

            <div className="p-4 rounded-xl bg-sage-50 border border-sage-200 text-center space-y-1">
              <span className="text-[11px] font-mono uppercase text-charcoal-500 font-bold block">
                Aluminum &amp; Steel
              </span>
              <strong className="text-2xl font-mono font-bold text-charcoal-900 block">
                420.0 kg
              </strong>
              <span className="text-[10px] text-charcoal-500">From structural laptop chassis</span>
            </div>
          </div>
        </div>

        {/* SECTION 3: PLATFORM FINANCIAL STATEMENT */}
        <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-display font-bold text-charcoal-900">
              3. Circular Platform Financial Reconciliation (Demo Environment)
            </h2>
            <p className="text-xs text-charcoal-600 mt-0.5">
              Transparent unit economics showing how refurbishment and bulk parts recovery sustain circular collection.
            </p>
          </div>

          <div className="border border-sage-200 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs font-display">
              <thead className="bg-sage-100/70 border-b border-sage-200 text-charcoal-700 font-bold uppercase text-[11px]">
                <tr>
                  <th className="p-3">Financial Category</th>
                  <th className="p-3">Description</th>
                  <th className="p-3 text-right">Inflow (+)</th>
                  <th className="p-3 text-right">Outflow (-)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-200">
                <tr>
                  <td className="p-3 font-bold text-charcoal-900">Customer Device Procurement</td>
                  <td className="p-3 text-charcoal-600">Doorstep valuation payouts disbursed to sellers</td>
                  <td className="p-3 text-right font-mono">—</td>
                  <td className="p-3 text-right font-mono text-charcoal-900">₹6,300</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-charcoal-900">Refurbishment Parts &amp; Testing</td>
                  <td className="p-3 text-charcoal-600">OEM batteries, thermal pads, keyboards</td>
                  <td className="p-3 text-right font-mono">—</td>
                  <td className="p-3 text-right font-mono text-charcoal-900">₹4,150</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-charcoal-900">Consumer Store Sales</td>
                  <td className="p-3 text-charcoal-600">Retail sales of certified refurbished electronics</td>
                  <td className="p-3 text-right font-mono text-emerald-700 font-bold">₹28,999</td>
                  <td className="p-3 text-right font-mono">—</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-charcoal-900">Wholesale Bulk Lots Revenue</td>
                  <td className="p-3 text-charcoal-600">Sales of component recovery lots to repair shops</td>
                  <td className="p-3 text-right font-mono text-emerald-700 font-bold">₹5,074</td>
                  <td className="p-3 text-right font-mono">—</td>
                </tr>
              </tbody>
              <tfoot className="bg-sage-50 font-bold border-t-2 border-sage-300 text-sm">
                <tr>
                  <td colSpan={2} className="p-3 text-charcoal-900">
                    Net Circular Operating Surplus
                  </td>
                  <td colSpan={2} className="p-3 text-right font-mono text-forest-900 text-base">
                    +₹23,623
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

