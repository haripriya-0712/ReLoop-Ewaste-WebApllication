"use client";

import React, { useEffect, useState } from "react";
import {
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Camera,
  Package,
  Phone,
  Navigation,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  DataCard,
  StatCard,
  StatusPill,
  Table,
  DemoBadge,
  useToast,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";

export default function StaffDashboardPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
  }, []);

  const navItems = [
    { label: "Assigned Pickups", href: "/staff/dashboard", icon: Truck, badge: "3" },
    { label: "Today's Schedule", href: "/staff/schedule", icon: Clock },
    { label: "Completed Runs", href: "/staff/completed", icon: CheckCircle2 },
    { label: "Facility Handover", href: "/staff/handover", icon: Package },
  ];

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Collection Staff"
      roleBadgeVariant="forest"
      user={{
        name: user?.fullName || "Rajesh Kumar",
        email: user?.email || "staff@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Staff Dashboard" },
        { label: "Active Dispatch" },
      ]}
    >
      <div className="space-y-8 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-forest-700">
                Vehicle: Van-04 (Zone B / South)
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Collection Staff Dispatch
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Pick up electronics from doorstep customers, verify item count, and hand over to diagnostic facility.
            </p>
          </div>
        </div>

        {/* Staff Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Pickups Scheduled Today"
            value="4"
            sublabel="2 completed, 2 remaining"
            icon={<Truck className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Units Collected"
            value="7"
            sublabel="Laptops, phones & desktops"
            icon={<Package className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Pending Handover"
            value="5 Units"
            sublabel="In vehicle van storage"
            icon={<Clock className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="On-Time Rate"
            value="98.4%"
            sublabel="Zone B logistics score"
            icon={<CheckCircle2 className="w-4 h-4" />}
            isDemo={true}
          />
        </div>

        {/* Pickups Table */}
        <DataCard className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Assigned Route Queue (Today&apos;s Run)
              </h3>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Update status on doorstep arrival, take collection photos, or record cancellation reasons.
              </p>
            </div>
          </div>

          <Table
            data={[
              {
                id: "RL-PK-88102",
                customer: "Ananya Deshmukh",
                phone: "+91 98450 11234",
                address: "42 4th Cross, 5th Block, Koramangala",
                timeSlot: "2:00 PM – 5:00 PM",
                items: "2 Units (1 ThinkPad, 1 iPad)",
                status: "Assigned",
              },
              {
                id: "RL-PK-88103",
                customer: "Karthik Raja",
                phone: "+91 97312 99012",
                address: "Flat 302, Green Glen Layout, Bellandur",
                timeSlot: "5:30 PM – 7:30 PM",
                items: "3 Units (2 Desktops, 1 CRT Display)",
                status: "Pending Pickup",
              },
            ]}
            keyExtractor={(item) => item.id}
            columns={[
              {
                key: "id",
                header: "Pickup ID",
                render: (d) => <span className="font-mono text-xs font-semibold">{d.id}</span>,
              },
              {
                key: "customer",
                header: "Customer & Contact",
                render: (d) => (
                  <div>
                    <p className="font-medium text-charcoal-900">{d.customer}</p>
                    <a
                      href={`tel:${d.phone}`}
                      className="text-xs text-forest-700 font-mono flex items-center gap-1 hover:underline"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{d.phone}</span>
                    </a>
                  </div>
                ),
              },
              {
                key: "address",
                header: "Address",
                render: (d) => (
                  <div className="max-w-xs text-xs text-charcoal-700 flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 text-forest-700 mt-0.5 flex-shrink-0" />
                    <span>{d.address}</span>
                  </div>
                ),
              },
              {
                key: "items",
                header: "Expected Units",
                render: (d) => (
                  <span className="text-xs font-mono font-medium text-charcoal-800">
                    {d.items}
                  </span>
                ),
              },
              {
                key: "actions",
                header: "Action",
                render: (d) => (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        toast.success("Status Updated", `Recorded pickup ${d.id} as Picked Up.`)
                      }
                    >
                      Confirm Pickup
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        </DataCard>
      </div>
    </DashboardShell>
  );
}

