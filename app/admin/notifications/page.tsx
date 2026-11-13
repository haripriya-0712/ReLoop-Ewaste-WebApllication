"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bell,
  Send,
  CheckCircle2,
  AlertTriangle,
  Truck,
  Cpu,
  DollarSign,
  User,
  Clock,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  DataCard,
  StatCard,
  StatusPill,
  DemoBadge,
  Input,
  Select,
  Modal,
  useToast,
} from "@/components/ui";
import { getAdminNavItems } from "@/components/features/admin/adminNav";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getStoredNotifications,
  markAsRead,
  markAllAsRead,
  dispatchNotification,
} from "@/lib/services/notifications";
import { NotificationItem, NotificationType, UserRole } from "@/types/database";

export default function AdminNotificationsPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [roleFilter, setRoleFilter] = useState<string>("all");

  // Broadcast Modal State
  const [isBroadcastModalOpen, setIsBroadcastModalOpen] = useState(false);
  const [broadcastRole, setBroadcastRole] = useState<UserRole | "all">("all");
  const [broadcastTitle, setBroadcastTitle] = useState("");
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [broadcastType, setBroadcastType] = useState<NotificationType>("system_alert");
  const [broadcastLink, setBroadcastLink] = useState("");
  const [isBroadcasting, setIsBroadcasting] = useState(false);

  const loadData = () => {
    setNotifications(getStoredNotifications());
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();

    const handleSync = () => loadData();
    window.addEventListener("reloop_notifications_updated", handleSync);
    return () => window.removeEventListener("reloop_notifications_updated", handleSync);
  }, []);

  const handleMarkRead = async (id: string) => {
    await markAsRead(id);
    loadData();
  };

  const handleMarkAllRead = async () => {
    await markAllAsRead(roleFilter === "all" ? undefined : roleFilter);
    toast.success("Updated", "All notifications marked as read.");
    loadData();
  };

  const handleBroadcastSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle.trim() || !broadcastMessage.trim()) {
      toast.error("Incomplete", "Please enter both a title and message.");
      return;
    }

    setIsBroadcasting(true);
    try {
      await dispatchNotification({
        recipientRole: broadcastRole,
        title: broadcastTitle,
        message: broadcastMessage,
        type: broadcastType,
        linkUrl: broadcastLink || undefined,
      });

      toast.success(
        "Notification Broadcast",
        `Dispatched to ${broadcastRole.toUpperCase()} audience.`
      );
      setIsBroadcastModalOpen(false);
      setBroadcastTitle("");
      setBroadcastMessage("");
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Error", "Could not dispatch notification.");
    } finally {
      setIsBroadcasting(false);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (roleFilter === "all") return true;
    return n.recipient_role === roleFilter || n.recipient_role === "all";
  });

  const unreadCount = filteredNotifications.filter((n) => !n.is_read).length;

  const getNotifIcon = (type: NotificationType) => {
    switch (type) {
      case "payment_processed":
        return <DollarSign className="w-5 h-5 text-emerald-600" />;
      case "pickup_assigned":
      case "pickup_completed":
        return <Truck className="w-5 h-5 text-amber-600" />;
      case "vendor_quotation_ready":
        return <Cpu className="w-5 h-5 text-signal" />;
      case "offer_received":
      case "inspection_finished":
        return <ShieldCheck className="w-5 h-5 text-forest-700" />;
      default:
        return <Bell className="w-5 h-5 text-charcoal-700" />;
    }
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
        { label: "Notification Center" },
      ]}
    >
      <div className="space-y-8 text-left">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider text-forest-800 font-bold">
                Communications &amp; Event Relays
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900">
              Platform Notification Center
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl font-display">
              Audit automated customer pickup alerts, diagnostic valuation offers, vendor quotation broadcasts, and field logistics dispatches.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllRead}
              >
                Mark All Read
              </Button>
            )}
            <Button
              variant="primary"
              size="md"
              leftIcon={<Send className="w-4 h-4" />}
              onClick={() => setIsBroadcastModalOpen(true)}
            >
              Broadcast Notification
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="Total Notifications"
            value={notifications.length.toString()}
            sublabel="All system channels"
            icon={<Bell className="w-4 h-4 text-forest-700" />}
            isDemo={true}
          />
          <StatCard
            label="Unread Alerts"
            value={unreadCount.toString()}
            sublabel="Awaiting recipient action"
            icon={<Clock className="w-4 h-4 text-amber-600" />}
            isDemo={true}
          />
          <StatCard
            label="Audience Segments"
            value="4"
            sublabel="Customers, Vendors, Staff, Admins"
            icon={<User className="w-4 h-4 text-charcoal-700" />}
            isDemo={true}
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 border-b border-sage-200 overflow-x-auto pb-1">
          {["all", "customer", "vendor", "collection_staff", "admin"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-lg transition-colors whitespace-nowrap capitalize ${
                roleFilter === r
                  ? "bg-forest-900 text-white font-bold"
                  : "bg-white text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              {r === "all" ? "All Recipients" : r.replace("_", " ")}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-xl border border-sage-200 text-charcoal-500 text-sm">
              No notifications matching this filter.
            </div>
          ) : (
            filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-4 rounded-xl border transition-all flex items-start gap-4 ${
                  notif.is_read
                    ? "bg-white border-sage-200"
                    : "bg-sage-50/70 border-sage-300 ring-1 ring-sage-200"
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-sage-200 flex items-center justify-center shrink-0 shadow-2xs">
                  {getNotifIcon(notif.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-charcoal-900">
                        {notif.title}
                      </span>
                      {!notif.is_read && (
                        <span className="w-2 h-2 rounded-full bg-forest-700" />
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-charcoal-400">
                      {new Date(notif.created_at).toLocaleString("en-IN", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <p className="text-xs text-charcoal-600 leading-relaxed font-display">
                    {notif.message}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 mt-2 pt-2 border-t border-sage-100 text-[11px] font-mono">
                    <span className="text-charcoal-500">
                      Target: <strong className="capitalize text-charcoal-800">{notif.recipient_role}</strong>{" "}
                      {notif.recipient_name && `(${notif.recipient_name})`}
                    </span>

                    <div className="flex items-center gap-3">
                      {notif.link_url && (
                        <Link
                          href={notif.link_url}
                          className="text-forest-700 hover:underline flex items-center gap-1 font-bold"
                        >
                          View Related Record <ExternalLink className="w-3 h-3" />
                        </Link>
                      )}
                      {!notif.is_read && (
                        <button
                          type="button"
                          onClick={() => handleMarkRead(notif.id)}
                          className="text-charcoal-400 hover:text-charcoal-700"
                        >
                          Dismiss
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* --- MODAL: BROADCAST NOTIFICATION --- */}
      {isBroadcastModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setIsBroadcastModalOpen(false)}
          title="Broadcast System Notification"
          maxWidth="md"
        >
          <form onSubmit={handleBroadcastSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                  Recipient Audience
                </label>
                <select
                  value={broadcastRole}
                  onChange={(e) => setBroadcastRole(e.target.value as any)}
                  className="w-full h-10 px-3 bg-white border border-sage-300 rounded-md text-xs font-display text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
                >
                  <option value="all">All Platform Users</option>
                  <option value="customer">Customers Only</option>
                  <option value="vendor">Verified Vendors Only</option>
                  <option value="collection_staff">Collection Fleet Staff</option>
                  <option value="admin">Administrators</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                  Notification Type
                </label>
                <select
                  value={broadcastType}
                  onChange={(e) => setBroadcastType(e.target.value as any)}
                  className="w-full h-10 px-3 bg-white border border-sage-300 rounded-md text-xs font-display text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
                >
                  <option value="system_alert">System Alert</option>
                  <option value="pickup_assigned">Pickup Logistics</option>
                  <option value="inspection_finished">Inspection Result</option>
                  <option value="payment_processed">Payment Disbursal</option>
                  <option value="vendor_quotation_ready">Vendor Quotation</option>
                </select>
              </div>
            </div>

            <Input
              label="Notification Headline"
              placeholder="e.g. Scheduled Central Facility Maintenance"
              value={broadcastTitle}
              onChange={(e) => setBroadcastTitle(e.target.value)}
              required
            />

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Notification Body Message
              </label>
              <textarea
                rows={3}
                placeholder="Enter detailed message for user dashboard notification stream..."
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full p-2.5 bg-white border border-sage-300 rounded-md text-xs font-display focus:outline-none focus:ring-1 focus:ring-forest-700"
                required
              />
            </div>

            <Input
              label="Optional Action Link URL"
              placeholder="e.g. /track or /store or /vendor/dashboard"
              value={broadcastLink}
              onChange={(e) => setBroadcastLink(e.target.value)}
            />

            <div className="flex justify-end gap-2 pt-2 border-t border-sage-200">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsBroadcastModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isBroadcasting}
                rightIcon={<Send className="w-3.5 h-3.5" />}
              >
                Broadcast Now
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </DashboardShell>
  );
}

