"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Filter,
  ShieldCheck,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Input,
  Select,
  StatusPill,
  DemoBadge,
  useToast,
  CircuitMotif,
  Avatar,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import { getPlatformUsers, toggleUserStatus, PlatformUser } from "@/lib/services/admin";
import { getAdminNavItems } from "@/components/features/admin/adminNav";
import { UserRole } from "@/types/database";

export default function AdminUsersPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [usersList, setUsersList] = useState<PlatformUser[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const loadData = async () => {
    const list = await getPlatformUsers();
    setUsersList(list);
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  const handleToggleStatus = async (targetUser: PlatformUser) => {
    const updated = await toggleUserStatus(targetUser.id);
    if (updated) {
      toast.info(
        updated.is_active ? "Account Activated" : "Account Suspended",
        `${targetUser.full_name} (${targetUser.role}) is now ${updated.is_active ? "active" : "suspended"}.`
      );
      loadData();
    }
  };

  const filteredUsers = usersList.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const matchesSearch =
      u.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.phone.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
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
        { label: "User Management" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
                Access Control & Directory
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Platform User Directory
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Inspect registered customer accounts, field collection personnel, verified vendors, and administrative roles.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-sage-100 text-forest-800 px-3 py-1.5 rounded-lg border border-sage-200 font-bold">
              {usersList.length} Registered Accounts
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border border-sage-200 rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Input
                placeholder="Search by name, email, or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {[
                { id: "all", label: "All Roles" },
                { id: "customer", label: "Customers" },
                { id: "collection_staff", label: "Collection Staff" },
                { id: "vendor", label: "Vendors" },
                { id: "admin", label: "Administrators" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setRoleFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    roleFilter === tab.id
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

        {/* User Table */}
        <div className="bg-white border border-sage-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-sage-50/80 border-b border-sage-200 text-charcoal-500 font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">User</th>
                  <th className="py-3.5 px-4 font-semibold">Contact Info</th>
                  <th className="py-3.5 px-4 font-semibold">Role</th>
                  <th className="py-3.5 px-4 font-semibold">Created Date</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-100">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-sage-50/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={u.full_name} size="sm" />
                          <div>
                            <span className="font-semibold text-charcoal-900 block">
                              {u.full_name}
                            </span>
                            <span className="text-[11px] text-charcoal-500 font-mono">
                              ID: {u.id.slice(0, 12)}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-charcoal-600 font-mono text-[11px]">
                        <span className="block">{u.email}</span>
                        <span className="block text-charcoal-400">{u.phone}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`font-mono text-[10px] uppercase font-bold px-2.5 py-0.5 rounded border ${
                            u.role === "admin"
                              ? "bg-forest-50 text-forest-800 border-forest-200"
                              : u.role === "collection_staff"
                              ? "bg-signal/20 text-charcoal-900 border-signal/30"
                              : u.role === "vendor"
                              ? "bg-sage-100 text-forest-900 border-sage-200"
                              : "bg-white text-charcoal-700 border-sage-200"
                          }`}
                        >
                          {u.role.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-charcoal-600">
                        {new Date(u.created_at).toLocaleDateString("en-IN", {
                          dateStyle: "medium",
                        })}
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusPill variant={u.is_active ? "success" : "error"} size="sm">
                          {u.is_active ? "Active" : "Suspended"}
                        </StatusPill>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {u.role !== "admin" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleToggleStatus(u)}
                            className={`text-[11px] py-1 px-2.5 h-7 ${
                              u.is_active
                                ? "text-status-error-text hover:bg-status-error-bg"
                                : "text-forest-700 hover:bg-forest-50"
                            }`}
                          >
                            {u.is_active ? "Suspend" : "Activate"}
                          </Button>
                        ) : (
                          <span className="text-[11px] text-charcoal-400 font-mono">Master</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-xs text-charcoal-500">
                      No platform users found matching your search.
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

