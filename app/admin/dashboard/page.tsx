"use client";

import React, { useEffect, useState } from "react";
import {
  ShieldCheck,
  Users,
  CheckCircle2,
  Clock,
  RefreshCw,
  Cpu,
  Recycle,
  PackageCheck,
  AlertTriangle,
  Building2,
  Sliders,
  FileText,
  BadgeAlert,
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
  useToast,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";

export default function AdminDashboardPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);

  // Vendor verification state
  const [pendingVendors, setPendingVendors] = useState([
    {
      id: "VND-APP-102",
      businessName: "Apex Spares & Motherboard Repair",
      regNo: "29AABCA1234D1Z8",
      type: "Repair Shop",
      contact: "Ramesh Sharma",
      email: "unverified@reloop.org",
      date: "Nov 12, 2026",
    },
    {
      id: "VND-APP-103",
      businessName: "GreenByte Component Harvesting",
      regNo: "29XYZPK9876R1Z4",
      type: "Component Reseller",
      contact: "Mohan Lal",
      email: "mohan@greenbyte.in",
      date: "Nov 12, 2026",
    },
  ]);

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
  }, []);

  const handleVerifyVendor = (id: string, name: string) => {
    setPendingVendors((prev) => prev.filter((v) => v.id !== id));
    toast.success("Vendor Verified", `${name} approved for bulk lots procurement.`);
  };

  const navItems = [
    { label: "Overview & Metrics", href: "/admin/dashboard", icon: Sliders },
    { label: "Vendor Verification", href: "/admin/vendors", icon: Building2, badge: `${pendingVendors.length}` },
    { label: "User Management", href: "/admin/users", icon: Users },
    { label: "Submissions Intake", href: "/admin/submissions", icon: RefreshCw, badge: "8" },
    { label: "Inspections & Routing", href: "/admin/inspections", icon: PackageCheck },
    { label: "Refurbishment QC", href: "/admin/refurbishment", icon: ShieldCheck },
    { label: "Bulk Lots & Inventory", href: "/admin/bulk-lots", icon: Cpu },
    { label: "Recycling Partners", href: "/admin/recycling", icon: Recycle },
    { label: "Audit Logs", href: "/admin/audit-logs", icon: FileText },
  ];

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
        { label: "Admin Console" },
        { label: "Overview" },
      ]}
    >
      <div className="space-y-8 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-forest-700">
                System Administration &amp; Facility Ops
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Facility Operations &amp; Circular Routing
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Central control across user profiles, vendor verification, diagnostic gates, and compliance records.
            </p>
          </div>
        </div>

        {/* Top Operational Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Pending Vendor Approvals"
            value={pendingVendors.length.toString()}
            sublabel="Awaiting compliance check"
            icon={<Building2 className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="In Intake Diagnostics"
            value="34"
            sublabel="At stage 1 testing bench"
            icon={<PackageCheck className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="In Refurbishment Queue"
            value="28"
            sublabel="Technician repair benches"
            icon={<RefreshCw className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Recycling Material"
            value="4.2 T"
            sublabel="Dispatched to certified smelters"
            icon={<Recycle className="w-4 h-4" />}
            isDemo={true}
          />
        </div>

        {/* Vendor Verification Queue (Core Phase 2 Feature) */}
        <DataCard className="space-y-4 border-amber-300/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-charcoal-900 text-signal flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-charcoal-900">
                  Vendor Verification Queue ({pendingVendors.length} Pending)
                </h3>
                <p className="text-xs text-charcoal-500">
                  Verify business registration documents before granting access to damaged device lots.
                </p>
              </div>
            </div>
            <StatusPill variant="warning" size="sm">
              Action Required
            </StatusPill>
          </div>

          <Table
            data={pendingVendors}
            keyExtractor={(item) => item.id}
            columns={[
              {
                key: "id",
                header: "App ID",
                render: (d) => <span className="font-mono text-xs font-semibold">{d.id}</span>,
              },
              {
                key: "businessName",
                header: "Business Name & GST",
                render: (d) => (
                  <div>
                    <p className="font-semibold text-charcoal-900">{d.businessName}</p>
                    <p className="text-xs text-charcoal-500 font-mono">GST: {d.regNo}</p>
                  </div>
                ),
              },
              {
                key: "type",
                header: "Category",
                render: (d) => (
                  <span className="text-xs px-2 py-0.5 rounded bg-sage-100 text-charcoal-800">
                    {d.type}
                  </span>
                ),
              },
              {
                key: "contact",
                header: "Contact Person",
                render: (d) => (
                  <div className="text-xs">
                    <p className="font-medium text-charcoal-900">{d.contact}</p>
                    <p className="text-charcoal-500 font-mono">{d.email}</p>
                  </div>
                ),
              },
              {
                key: "actions",
                header: "Audit Decision",
                render: (d) => (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleVerifyVendor(d.id, d.businessName)}
                    >
                      Approve &amp; Verify
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setPendingVendors((prev) => prev.filter((v) => v.id !== d.id));
                        toast.error("Application Rejected", `${d.businessName} marked as rejected.`);
                      }}
                    >
                      Reject
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        </DataCard>

        {/* Live Facility Intake Manifest */}
        <DataCard className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Recent Device Intake Manifest
              </h3>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Every unit is stamped with a unique barcode on facility reception.
              </p>
            </div>
          </div>

          <Table
            data={[
              {
                id: "DEV-1090",
                device: "ThinkPad T490 14-inch",
                source: "Customer: Ananya Deshmukh",
                tested: "Cracked hinge, healthy battery, powers on",
                outcome: "Refurbishment",
                inspector: "Tech: Imran S.",
              },
              {
                id: "DEV-1091",
                device: "iPhone 11 Black (64GB)",
                source: "Customer: Rajesh V.",
                tested: "Damaged logic board, pristine display",
                outcome: "Bulk Parts Recovery",
                inspector: "Tech: Anand P.",
              },
              {
                id: "DEV-1092",
                device: "CRT Monitor 17-inch",
                source: "Commercial: TechCorp Ltd",
                tested: "Cathode tube intact, high lead glass",
                outcome: "Responsible Recycling",
                inspector: "Compliance: Meera N.",
              },
            ]}
            keyExtractor={(d) => d.id}
            columns={[
              {
                key: "id",
                header: "Unit ID",
                render: (d) => <span className="font-mono text-xs font-semibold">{d.id}</span>,
              },
              {
                key: "device",
                header: "Device Model & Source",
                render: (d) => (
                  <div>
                    <p className="font-medium text-charcoal-900">{d.device}</p>
                    <p className="text-xs text-charcoal-500">{d.source}</p>
                  </div>
                ),
              },
              {
                key: "tested",
                header: "Diagnostic Findings",
                render: (d) => <span className="text-xs text-charcoal-700 font-mono">{d.tested}</span>,
              },
              {
                key: "outcome",
                header: "Assigned Pathway",
                render: (d) => (
                  <StatusPill
                    variant={
                      d.outcome === "Refurbishment"
                        ? "forest"
                        : d.outcome === "Bulk Parts Recovery"
                        ? "signal"
                        : "neutral"
                    }
                    size="sm"
                  >
                    {d.outcome}
                  </StatusPill>
                ),
              },
              {
                key: "inspector",
                header: "Inspector",
                render: (d) => (
                  <span className="text-xs text-charcoal-600 font-mono">{d.inspector}</span>
                ),
              },
            ]}
          />
        </DataCard>
      </div>
    </DashboardShell>
  );
}

