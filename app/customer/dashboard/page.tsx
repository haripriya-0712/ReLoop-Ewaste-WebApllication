"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Package,
  Clock,
  CheckCircle2,
  Plus,
  ShoppingBag,
  MapPin,
  User,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Bell,
  DollarSign,
  ExternalLink,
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
import { getNotifications, markAsRead } from "@/lib/services/notifications";
import { NotificationItem } from "@/types/database";

export default function CustomerDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [customerNotifs, setCustomerNotifs] = useState<NotificationItem[]>([]);

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    getNotifications("customer").then((list) => setCustomerNotifs(list));

    const handleSync = () => {
      getNotifications("customer").then((list) => setCustomerNotifs(list));
    };
    window.addEventListener("reloop_notifications_updated", handleSync);
    return () => window.removeEventListener("reloop_notifications_updated", handleSync);
  }, []);

  const navItems = [
    { label: "Overview", href: "/customer/dashboard", icon: Package },
    { label: "My Submissions", href: "/customer/submissions", icon: RefreshCw, badge: "2" },
    { label: "Pickup Tracking", href: "/track", icon: Clock },
    { label: "Store Orders", href: "/customer/orders", icon: ShoppingBag, badge: "1" },
    { label: "Saved Addresses", href: "/customer/addresses", icon: MapPin },
    { label: "Account Profile", href: "/customer/profile", icon: User },
  ];

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Customer Portal"
      roleBadgeVariant="forest"
      user={{
        name: user?.fullName || "Ananya Deshmukh",
        email: user?.email || "customer@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Customer Dashboard" },
      ]}
    >
      <div className="space-y-8 text-left">
        {/* Welcome Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-forest-700">
                Customer Account
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Welcome back, {user?.fullName || "Ananya"}
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Track your e-waste requests, inspect diagnostic reports, and manage store purchases.
            </p>
          </div>

          <Link href="/give-ewaste">
            <Button
              variant="primary"
              size="md"
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Give More E-Waste
            </Button>
          </Link>
        </div>

        {/* Real Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Active Pickups"
            value="1"
            sublabel="Scheduled for today"
            icon={<Clock className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Devices Given"
            value="3"
            sublabel="Individually processed"
            icon={<Package className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Refurbished & Rehomed"
            value="2"
            sublabel="Direct consumer sale"
            icon={<RefreshCw className="w-4 h-4" />}
            isDemo={true}
          />
          <StatCard
            label="Pending Value Offer"
            value="₹4,200"
            sublabel="Post-inspection payout"
            icon={<ShieldCheck className="w-4 h-4" />}
            isDemo={true}
          />
        </div>

        {/* Active Pickup Status Card */}
        <DataCard className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-forest-700 animate-pulse" />
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Live Pickup: #RL-PK-88102
              </h3>
            </div>
            <StatusPill variant="forest" size="sm">
              Collection Assigned
            </StatusPill>
          </div>

          <div className="p-4 rounded-lg bg-sage-50 border border-sage-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-charcoal-500 block">Assigned Driver</span>
              <span className="font-display font-semibold text-charcoal-900">
                Rajesh K. (Cargo Van 04)
              </span>
            </div>
            <div>
              <span className="text-charcoal-500 block">Scheduled Time Slot</span>
              <span className="font-display font-semibold text-charcoal-900">
                Today, 2:00 PM – 5:00 PM
              </span>
            </div>
            <div>
              <span className="text-charcoal-500 block">Intake Units</span>
              <span className="font-display font-semibold text-charcoal-900">
                2 Devices (1 Laptop, 1 Tablet)
              </span>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <Link href="/track">
              <Button
                variant="outline"
                size="sm"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                View Detailed Milestones
              </Button>
            </Link>
          </div>
        </DataCard>

        {/* Customer Notification Stream */}
        {customerNotifs.length > 0 && (
          <DataCard className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-forest-700" />
                <h3 className="font-display font-bold text-base text-charcoal-900">
                  Recent Alerts &amp; Valuation Updates
                </h3>
              </div>
              <span className="text-xs font-mono text-charcoal-500">
                {customerNotifs.filter((n) => !n.is_read).length} unread
              </span>
            </div>

            <div className="divide-y divide-sage-100">
              {customerNotifs.map((n) => (
                <div key={n.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <strong className="text-charcoal-900">{n.title}</strong>
                      {!n.is_read && <span className="w-1.5 h-1.5 rounded-full bg-forest-700" />}
                    </div>
                    <p className="text-charcoal-600 leading-relaxed">{n.message}</p>
                    <span className="text-[10px] font-mono text-charcoal-400">
                      {new Date(n.created_at).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  {n.link_url && (
                    <Link
                      href={n.link_url}
                      className="text-forest-700 hover:underline flex items-center gap-1 font-bold shrink-0 pt-0.5"
                    >
                      View <ExternalLink className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </DataCard>
        )}

        {/* Processed Devices Table */}
        <DataCard className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Your Processed Electronics &amp; Outcomes
              </h3>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Every device is inspected individually and routed according to its salvage potential.
              </p>
            </div>
          </div>

          <Table
            data={[
              {
                id: "DEV-8821",
                model: "ThinkPad T490 14-inch",
                condition: "Cracked hinge, good battery",
                outcome: "Refurbishment",
                grade: "B",
                payout: "₹4,200",
                status: "Approved",
              },
              {
                id: "DEV-8822",
                model: "iPhone 11 (64GB)",
                condition: "Boot loop, intact OLED display",
                outcome: "Bulk Parts Recovery",
                grade: "parts",
                payout: "₹1,800",
                status: "Allocated to Lot #89",
              },
            ]}
            keyExtractor={(item) => item.id}
            columns={[
              {
                key: "id",
                header: "Unit ID",
                render: (d) => <span className="font-mono text-xs font-semibold">{d.id}</span>,
              },
              {
                key: "model",
                header: "Model & Diagnosis",
                render: (d) => (
                  <div>
                    <p className="font-medium text-charcoal-900">{d.model}</p>
                    <p className="text-xs text-charcoal-500 font-mono">{d.condition}</p>
                  </div>
                ),
              },
              {
                key: "grade",
                header: "Grade",
                render: (d) => <RatingGrade grade={d.grade} size="sm" />,
              },
              {
                key: "outcome",
                header: "Circular Outcome",
                render: (d) => (
                  <StatusPill
                    variant={d.outcome === "Refurbishment" ? "forest" : "signal"}
                    size="sm"
                  >
                    {d.outcome}
                  </StatusPill>
                ),
              },
              {
                key: "payout",
                header: "Final Payout",
                render: (d) => (
                  <span className="font-display font-semibold text-charcoal-900">
                    {d.payout}
                  </span>
                ),
              },
            ]}
          />
        </DataCard>
      </div>
    </DashboardShell>
  );
}

