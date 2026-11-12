"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Cpu,
  Layers,
  FileText,
  ShoppingBag,
  Building2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  DataCard,
  StatCard,
  StatusPill,
  RatingGrade,
  Table,
  DemoBadge,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";

export default function VendorDashboardPage() {
  const [user, setUser] = useState<AuthSessionUser | null>(null);

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
  }, []);

  const navItems = [
    { label: "Bulk Lots Catalog", href: "/vendor/dashboard", icon: Cpu },
    { label: "My Quotations", href: "/vendor/quotations", icon: FileText, badge: "2" },
    { label: "Purchase Orders", href: "/vendor/orders", icon: ShoppingBag, badge: "1" },
    { label: "Invoices & Manifests", href: "/vendor/invoices", icon: Layers },
    { label: "Business Credentials", href: "/vendor/profile", icon: Building2 },
  ];

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Verified Vendor"
      roleBadgeVariant="signal"
      user={{
        name: user?.fullName || "Kavita Electronics",
        email: user?.email || "vendor@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Vendor Portal" },
        { label: "Wholesale Lots" },
      ]}
    >
      <div className="space-y-8 text-left">
        {/* Verification Status Banner */}
        <div className="p-4 rounded-xl border border-signal/40 bg-amber-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-charcoal-900 text-signal flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-sm text-charcoal-900">
                  Business Entity Verified (GST Reg: 29AAEC1029F1Z2)
                </span>
                <StatusPill variant="signal" size="sm">
                  Verified Vendor
                </StatusPill>
              </div>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Full access granted to inspect and place purchase requests for wholesale damaged device lots.
              </p>
            </div>
          </div>
          <DemoBadge />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Available Bulk Lots"
            value="18"
            sublabel="Ready for dismantling"
            icon={<Cpu className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Active Quotations"
            value="2"
            sublabel="Under review by admin"
            icon={<FileText className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Components Recovered"
            value="340+"
            sublabel="Displays, boards & RAM"
            icon={<Layers className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Total Procurement"
            value="₹1,24,500"
            sublabel="Fiscal YTD"
            icon={<ShoppingBag className="w-4 h-4" />}
            isDemo={true}
          />
        </div>

        {/* Bulk Lots Table */}
        <DataCard className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Available Wholesale Lots (Bulk Parts Recovery)
              </h3>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Devices too damaged for consumer refurbishment. Sold exclusively to verified technicians.
              </p>
            </div>
          </div>

          <Table
            data={[
              {
                id: "LOT-2024-08",
                category: "Laptops (Motherboards & Displays)",
                count: "15 Units",
                models: "ThinkPad T480 / Dell Latitude 5490",
                components: "Intact displays, DDR4 RAM sticks, WiFi cards",
                price: "₹38,000",
                minQty: "1 Lot (15 units)",
              },
              {
                id: "LOT-2024-09",
                category: "Workstations & Power Units",
                count: "8 Units",
                models: "HP ProDesk 600 G4 Mini",
                components: "Motherboards, heatsinks, i5 processors, chassis",
                price: "₹24,500",
                minQty: "1 Lot (8 units)",
              },
            ]}
            keyExtractor={(item) => item.id}
            columns={[
              {
                key: "id",
                header: "Lot ID",
                render: (d) => <span className="font-mono text-xs font-semibold">{d.id}</span>,
              },
              {
                key: "category",
                header: "Category & Models",
                render: (d) => (
                  <div>
                    <p className="font-medium text-charcoal-900">{d.category}</p>
                    <p className="text-xs text-charcoal-500 font-mono">{d.models}</p>
                  </div>
                ),
              },
              {
                key: "components",
                header: "Key Salvageable Components",
                render: (d) => (
                  <span className="text-xs text-charcoal-700">{d.components}</span>
                ),
              },
              {
                key: "count",
                header: "Quantity",
                render: (d) => (
                  <span className="font-display font-semibold text-charcoal-900">
                    {d.count}
                  </span>
                ),
              },
              {
                key: "price",
                header: "Bulk Price",
                render: (d) => (
                  <span className="font-display font-bold text-forest-700">
                    {d.price}
                  </span>
                ),
              },
              {
                key: "actions",
                header: "Action",
                render: () => (
                  <Button variant="secondary" size="sm">
                    Request Quote
                  </Button>
                ),
              },
            ]}
          />
        </DataCard>
      </div>
    </DashboardShell>
  );
}

