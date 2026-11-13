"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Search,
  Filter,
  ShieldCheck,
  Clock,
  User,
  Database,
  ArrowRight,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Input,
  Select,
  StatusPill,
  DemoBadge,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import { getAuditLogs, AuditLogItem } from "@/lib/services/admin";
import { getAdminNavItems } from "@/components/features/admin/adminNav";

export default function AdminAuditLogsPage() {
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  const loadData = async () => {
    const list = await getAuditLogs();
    setLogs(list);
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  const filteredLogs = logs.filter((log) => {
    const matchesAction = actionFilter === "all" || log.action.includes(actionFilter);
    const matchesSearch =
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.actor_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.record_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.table_name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAction && matchesSearch;
  });

  const navItems = getAdminNavItems();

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
        { label: "Audit Logs" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
                Immutable Custody Ledger
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Platform Audit Logs
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Chronological cryptographic record of administrative decisions, vendor approvals, route dispatches, and diagnostic outcomes.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-sage-100 text-forest-800 px-3 py-1.5 rounded-lg border border-sage-200 font-bold">
              {logs.length} Total Audit Records
            </span>
          </div>
        </div>

        {/* Search and Action Filter */}
        <div className="bg-white border border-sage-200 rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Input
                placeholder="Search audit trail by actor, record ID, or event details..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {[
                { id: "all", label: "All Events" },
                { id: "VENDOR", label: "Vendor Verification" },
                { id: "PICKUP", label: "Pickup & Route" },
                { id: "STAFF", label: "Staff Fleet" },
                { id: "USER", label: "User Access" },
                { id: "PAYOUT", label: "Payouts" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActionFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    actionFilter === tab.id
                      ? "bg-forest-700 text-white shadow-xs"
                      : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="bg-white border border-sage-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-sage-50/80 border-b border-sage-200 text-charcoal-500 font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Timestamp</th>
                  <th className="py-3.5 px-4 font-semibold">Action</th>
                  <th className="py-3.5 px-4 font-semibold">Target Table / ID</th>
                  <th className="py-3.5 px-4 font-semibold">Actor Signature</th>
                  <th className="py-3.5 px-4 font-semibold">Event Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-100">
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-sage-50/40 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-charcoal-500 text-[11px] whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleString("en-IN", {
                          dateStyle: "short",
                          timeStyle: "medium",
                        })}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-forest-50 text-forest-800 border border-forest-200 uppercase">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-charcoal-600">
                        <span className="text-charcoal-800 font-semibold">{log.table_name}</span>
                        <span className="text-charcoal-400 block text-[10px]">
                          {log.record_id}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-charcoal-900">
                        {log.actor_name}
                      </td>
                      <td className="py-3.5 px-4 text-charcoal-700 leading-relaxed max-w-md">
                        {log.details}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-xs text-charcoal-500">
                      No audit events found matching your filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

