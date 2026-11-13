"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Truck,
  Phone,
  Navigation,
  ExternalLink,
  ChevronRight,
  Package,
  CheckCircle2,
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

export default function StaffSchedulePage() {
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [pickups, setPickups] = useState<PickupWithDetails[]>([]);

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    getStaffPickups().then(setPickups);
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
        { label: "Upcoming Schedule" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-forest-700">
                Route Dispatch Forecast
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Upcoming Route Schedule
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Inspect upcoming scheduled doorstep collections, address locations, and customer time windows.
            </p>
          </div>

          <Link href="/staff/dashboard">
            <Button variant="primary" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
              Today&apos;s Active Run
            </Button>
          </Link>
        </div>

        {/* Schedule List */}
        <div className="space-y-4">
          {pickups.map((p) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${p.address.street_address}, ${p.address.city}, Karnataka ${p.address.postal_code}`
            )}`;

            return (
              <div
                key={p.id}
                className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs hover:border-sage-300 transition-all space-y-4 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-sage-100">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-base font-bold text-forest-800">
                      {p.reference_no}
                    </span>
                    <StatusPill variant={p.status === "completed" ? "success" : "info"} size="sm">
                      {p.status}
                    </StatusPill>
                    <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sage-100 text-charcoal-800 border border-sage-200">
                      {p.submission_type}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] text-charcoal-600">
                    <Calendar className="w-3.5 h-3.5 text-forest-700" />
                    <span>{p.scheduled_date}</span>
                    <span className="text-charcoal-400">·</span>
                    <Clock className="w-3.5 h-3.5 text-forest-700" />
                    <span>{p.scheduled_time_slot}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-sage-50/70 p-3 rounded-lg border border-sage-200 space-y-1">
                    <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Customer</span>
                    <span className="font-bold text-charcoal-900 block">{p.customer_name}</span>
                    <span className="text-charcoal-600 font-mono">+91 {p.contact_phone}</span>
                  </div>

                  <div className="bg-sage-50/70 p-3 rounded-lg border border-sage-200 space-y-1">
                    <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Address</span>
                    <span className="text-charcoal-800 block truncate">
                      {p.address.street_address}, {p.address.city} - {p.address.postal_code}
                    </span>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-forest-700 hover:underline flex items-center gap-1 font-semibold text-xs pt-0.5"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Google Maps Route</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardShell>
  );
}

