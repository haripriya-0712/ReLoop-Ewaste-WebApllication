"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Truck,
  Phone,
  Package,
  Calendar,
  Barcode,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  StatusPill,
  DemoBadge,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import { getStaffPickups } from "@/lib/services/staff";
import { PickupWithDetails } from "@/lib/services/db";

export default function StaffCompletedPage() {
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [pickups, setPickups] = useState<PickupWithDetails[]>([]);

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    getStaffPickups().then((all) => {
      setPickups(
        all.filter(
          (p) =>
            p.status === "received_at_facility" ||
            p.status === "inspection" ||
            p.status === "completed" ||
            p.status === "pickup_failed"
        )
      );
    });
  }, []);

  const navItems = [
    { label: "Assigned Routes", href: "/staff/dashboard", icon: Truck },
    { label: "Facility Handover", href: "/staff/handover", icon: Package },
    { label: "Upcoming Schedule", href: "/staff/schedule", icon: Clock },
    { label: "Completed History", href: "/staff/completed", icon: CheckCircle2 },
  ];

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Collection Logistics Staff"
      roleBadgeVariant="forest"
      user={{
        name: user?.fullName || "Rajesh Kumar",
        email: user?.email || "staff@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Staff Console", href: "/staff/dashboard" },
        { label: "Completed Runs" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-forest-700">
                Custody Archive & Proof of Collection
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Completed Collection Runs
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Archive of all doorstep hardware collections successfully executed, sealed, and handed over to diagnostic bay staff.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-sage-100 text-forest-800 px-3 py-1.5 rounded-lg border border-sage-200 font-bold">
              {pickups.length} Completed Route Runs
            </span>
          </div>
        </div>

        {/* Completed Runs List */}
        <div className="space-y-4">
          {pickups.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4 text-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-sage-100">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-base font-bold text-forest-800">
                    {p.reference_no}
                  </span>
                  <StatusPill
                    variant={
                      p.status === "completed" || p.status === "received_at_facility"
                        ? "success"
                        : p.status === "pickup_failed"
                        ? "error"
                        : "info"
                    }
                    size="sm"
                  >
                    {p.status}
                  </StatusPill>
                  <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sage-100 text-charcoal-800 border border-sage-200">
                    {p.total_items} unit(s)
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px] text-charcoal-500">
                  <Calendar className="w-3.5 h-3.5 text-forest-700" />
                  <span>Collected: {p.scheduled_date}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-sage-50/70 p-3 rounded-lg border border-sage-200">
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Contributor</span>
                  <strong className="text-charcoal-900 block">{p.customer_name}</strong>
                  <span className="text-charcoal-600 block text-[11px]">{p.address.street_address}, {p.address.city}</span>
                </div>

                <div className="bg-sage-50/70 p-3 rounded-lg border border-sage-200">
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Custodial Outcome</span>
                  <span className="text-forest-800 font-semibold block">
                    {p.status === "pickup_failed" ? `Failed: ${p.failure_reason}` : "Handed over at Central Peenya Bay"}
                  </span>
                  <span className="text-charcoal-500 block text-[10px] font-mono mt-0.5">
                    {p.handover_confirmed_at ? `Time: ${new Date(p.handover_confirmed_at).toLocaleTimeString("en-IN")}` : "Custody logged"}
                  </span>
                </div>

                <div className="bg-sage-50/70 p-3 rounded-lg border border-sage-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Custody Log</span>
                    <span className="text-charcoal-700 text-[11px] font-medium block">
                      {p.history.length} audit entries
                    </span>
                  </div>
                  <Link href={`/track?ref=${p.reference_no}`}>
                    <Button variant="outline" size="sm" className="text-xs">
                      View Timeline
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}

