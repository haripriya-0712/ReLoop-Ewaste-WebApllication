"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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
  Truck,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Sliders,
  DollarSign,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  StatCard,
  StatusPill,
  DemoBadge,
  useToast,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getAdminMetrics,
  getVendorApplications,
  getAuditLogs,
  verifyVendor,
  VendorApplication,
  AuditLogItem,
} from "@/lib/services/admin";
import { getAllPickups, PickupWithDetails } from "@/lib/services/db";
import { getAdminNavItems } from "@/components/features/admin/adminNav";

export default function AdminDashboardPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [metrics, setMetrics] = useState({
    totalSubmissions: 3,
    pendingAssignment: 1,
    inProgress: 2,
    completed: 1,
    pendingVendorsCount: 2,
    totalStaff: 3,
    totalUsers: 5,
  });
  const [pickups, setPickups] = useState<PickupWithDetails[]>([]);
  const [pendingVendors, setPendingVendors] = useState<VendorApplication[]>([]);
  const [recentLogs, setRecentLogs] = useState<AuditLogItem[]>([]);

  const loadData = async () => {
    const [m, pList, vList, logs] = await Promise.all([
      getAdminMetrics(),
      getAllPickups(),
      getVendorApplications(),
      getAuditLogs(),
    ]);
    setMetrics(m);
    setPickups(pList);
    setPendingVendors(vList.filter((v) => v.verification_status === "pending"));
    setRecentLogs(logs.slice(0, 5));
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  const handleQuickVerifyVendor = async (id: string, name: string) => {
    await verifyVendor(id, user?.fullName || "Dr. Vikram Seth");
    toast.success("Vendor Verified", `${name} approved for wholesale bulk lots procurement.`);
    loadData();
  };

  const navItems = getAdminNavItems(metrics.pendingVendorsCount, metrics.pendingAssignment);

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
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
                Platform Operations & Governance
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Executive Overview
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Centralized command of customer e-waste intake, doorstep pickup dispatch, vendor verification, and custodial audits.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/admin/submissions">
              <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Manage Pickups
              </Button>
            </Link>
          </div>
        </div>

        {/* Real-time Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Submissions"
            value={metrics.totalSubmissions}
            sublabel="Customer intake requests"
            icon={<RefreshCw className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Awaiting Staff Assignment"
            value={metrics.pendingAssignment}
            sublabel="Needs route dispatcher"
            icon={<Clock className="w-4 h-4 text-signal" />}
          />
          <StatCard
            label="Pending Vendor Reviews"
            value={metrics.pendingVendorsCount}
            sublabel="Awaiting GST verification"
            icon={<Building2 className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Active Field Logistics Staff"
            value={metrics.totalStaff}
            sublabel="Assigned across city zones"
            icon={<Truck className="w-4 h-4 text-forest-700" />}
          />
        </div>

        {/* Priority Action Queues */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Pending Vendor Verification Queue */}
          <div className="lg:col-span-7 bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-sage-100">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-forest-700" />
                <h3 className="font-display font-bold text-base text-charcoal-900">
                  Vendor Applications Awaiting Verification
                </h3>
              </div>
              <Link href="/admin/vendors" className="text-xs text-forest-700 hover:underline flex items-center gap-1 font-semibold">
                View All <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {pendingVendors.length > 0 ? (
              <div className="space-y-3">
                {pendingVendors.map((vendor) => (
                  <div
                    key={vendor.id}
                    className="p-4 rounded-lg border border-sage-200 bg-sage-50/40 hover:bg-sage-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-sm text-charcoal-900">
                          {vendor.business_name}
                        </span>
                        <span className="bg-signal/20 text-charcoal-800 text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase">
                          Pending Review
                        </span>
                      </div>
                      <p className="text-charcoal-600">
                        {vendor.business_type} · GST: <span className="font-mono">{vendor.registration_no}</span>
                      </p>
                      <p className="text-[11px] text-charcoal-500">
                        Contact: {vendor.contact_person} ({vendor.phone}) · {vendor.city}, {vendor.state}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleQuickVerifyVendor(vendor.id, vendor.business_name)}
                        leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                      >
                        Approve
                      </Button>
                      <Link href="/admin/vendors">
                        <Button size="sm" variant="outline">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-charcoal-500">
                <CheckCircle2 className="w-6 h-6 text-forest-700 mx-auto mb-2" />
                All vendor applications have been verified. Zero pending reviews.
              </div>
            )}
          </div>

          {/* Right: Quick Operational Dispatch Info */}
          <div className="lg:col-span-5 bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-sage-100">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-forest-700" />
                <h3 className="font-display font-bold text-base text-charcoal-900">
                  Doorstep Logistics Dispatch
                </h3>
              </div>
              <Link href="/admin/submissions" className="text-xs text-forest-700 hover:underline flex items-center gap-1 font-semibold">
                Manage <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-lg bg-forest-50/80 border border-forest-200 text-forest-900">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold">Next Route Dispatch</span>
                  <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border border-forest-200">
                    Tomorrow, 09:00 AM
                  </span>
                </div>
                <p className="text-xs text-forest-800">
                  Indiranagar & Koramangala Zone: Electric Cargo Van KA-01-EV-4421 operated by Rajesh Kumar.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-sage-50 border border-sage-200 space-y-2">
                <span className="font-bold text-charcoal-900 block">Custodial Verification Policy</span>
                <p className="text-charcoal-600 leading-relaxed text-[11px]">
                  All devices received at the Peenya hub undergo mandatory tamper-evident barcode validation and NIST 800-88 storage clearing before diagnostic testing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Submissions Table Preview */}
        <div className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-sage-100">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Recent Customer Submissions
              </h3>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Overview of latest doorstep intake manifests registered by contributors.
              </p>
            </div>
            <Link href="/admin/submissions">
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                View All Submissions
              </Button>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-sage-50/70 border-b border-sage-200 text-charcoal-500 font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Reference</th>
                  <th className="py-3 px-4 font-semibold">Customer</th>
                  <th className="py-3 px-4 font-semibold">City</th>
                  <th className="py-3 px-4 font-semibold">Items</th>
                  <th className="py-3 px-4 font-semibold">Pathway</th>
                  <th className="py-3 px-4 font-semibold">Assigned Staff</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-100">
                {pickups.slice(0, 5).map((p) => (
                  <tr key={p.id} className="hover:bg-sage-50/50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-forest-800">
                      {p.reference_no}
                    </td>
                    <td className="py-3 px-4 font-medium text-charcoal-900">
                      {p.customer_name}
                    </td>
                    <td className="py-3 px-4 text-charcoal-600">
                      {p.address.city}
                    </td>
                    <td className="py-3 px-4 font-mono">
                      {p.total_items} {p.total_items === 1 ? "device" : "devices"}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sage-100 text-forest-900 border border-sage-200">
                        {p.submission_type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-charcoal-700">
                      {p.assigned_staff_name || (
                        <span className="text-signal font-semibold">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <StatusPill
                        variant={
                          p.status === "completed"
                            ? "success"
                            : p.status === "inspection" || p.status === "processing"
                            ? "warning"
                            : "info"
                        }
                        size="sm"
                      >
                        {p.status}
                      </StatusPill>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link href={`/track?ref=${p.reference_no}`}>
                        <Button variant="ghost" size="sm" className="text-forest-700">
                          Track
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Immutable Audit Logs Stream Preview */}
        <div className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-sage-100">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Immutable Platform Audit Log
              </h3>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Cryptographically tracked administrative and custodial events.
              </p>
            </div>
            <Link href="/admin/audit-logs">
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                View Complete Log
              </Button>
            </Link>
          </div>

          <div className="divide-y divide-sage-100">
            {recentLogs.map((log) => (
              <div key={log.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-forest-50 text-forest-800 border border-forest-200">
                    {log.action}
                  </span>
                  <span className="text-charcoal-800">{log.details}</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-charcoal-500 font-mono shrink-0">
                  <span>By: {log.actor_name}</span>
                  <span>{new Date(log.timestamp).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
