"use client";

import React, { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Bell,
  Search,
  LogOut,
  ChevronRight,
  ShieldCheck,
  User,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";

export interface NavLinkItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

export interface DashboardShellProps {
  children: ReactNode;
  navItems: NavLinkItem[];
  roleTitle: string;
  roleBadgeVariant?: "forest" | "signal" | "info" | "neutral";
  user?: {
    name: string;
    email: string;
    avatarUrl?: string;
  };
  onSignOut?: () => void;
  breadcrumbs?: BreadcrumbItem[];
}

export function DashboardShell({
  children,
  navItems,
  roleTitle,
  roleBadgeVariant = "forest",
  user = {
    name: "Alex Vance",
    email: "alex@reloop.org",
  },
  onSignOut,
  breadcrumbs,
}: DashboardShellProps) {
  const pathname = usePathname();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-offwhite flex flex-col md:flex-row text-charcoal-900">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col border-r border-sage-200 bg-white transition-all duration-300 z-30 sticky top-0 h-screen",
          isSidebarCollapsed ? "w-20" : "w-64"
        )}
      >
        {/* Brand / Logo Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-sage-200">
          <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-forest-700 flex items-center justify-center text-white flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col">
                <span className="font-display font-bold text-base tracking-tight text-forest-900 leading-none">
                  ReLoop
                </span>
                <span className="text-[10px] font-display uppercase tracking-widest text-charcoal-500 font-semibold mt-0.5">
                  {roleTitle}
                </span>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1.5 rounded-md text-charcoal-400 hover:text-charcoal-700 hover:bg-sage-100 transition-colors"
            title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-display font-medium transition-all group select-none",
                  isActive
                    ? "bg-forest-700 text-white font-semibold shadow-xs"
                    : "text-charcoal-700 hover:bg-sage-100 hover:text-forest-900"
                )}
                title={isSidebarCollapsed ? item.label : undefined}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 flex-shrink-0 transition-colors",
                    isActive ? "text-white" : "text-charcoal-500 group-hover:text-forest-700"
                  )}
                />
                {!isSidebarCollapsed && (
                  <span className="flex-1 truncate">{item.label}</span>
                )}
                {!isSidebarCollapsed && item.badge && (
                  <span
                    className={cn(
                      "text-[10px] font-mono px-1.5 py-0.2 rounded-full",
                      isActive ? "bg-forest-800 text-sage-200" : "bg-sage-200 text-charcoal-700"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User profile & footer */}
        <div className="p-3 border-t border-sage-200 bg-sage-50/50">
          <div className="flex items-center gap-3">
            <Avatar name={user.name} src={user.avatarUrl} size="sm" />
            {!isSidebarCollapsed && (
              <div className="flex-1 min-w-0 text-left">
                <p className="text-xs font-display font-medium text-charcoal-900 truncate">
                  {user.name}
                </p>
                <p className="text-[10px] text-charcoal-500 truncate">{user.email}</p>
              </div>
            )}
            {onSignOut && (
              <button
                type="button"
                onClick={onSignOut}
                className="p-1.5 rounded-md text-charcoal-400 hover:text-status-error-text hover:bg-status-error-bg/30 transition-colors"
                title="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden h-14 bg-white border-b border-sage-200 px-4 flex items-center justify-between sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-forest-700 flex items-center justify-center text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 21h5v-5" />
            </svg>
          </div>
          <span className="font-display font-bold text-sm tracking-tight text-forest-900">
            ReLoop
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-sage-100 text-charcoal-700 font-display font-medium">
            {roleTitle}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-md text-charcoal-700 hover:bg-sage-100"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-14 bg-forest-900/40 backdrop-blur-xs z-50 flex flex-col">
          <div className="bg-white border-b border-sage-200 p-4 space-y-2 max-h-[80vh] overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-display font-medium",
                    isActive
                      ? "bg-forest-700 text-white font-semibold"
                      : "text-charcoal-700 hover:bg-sage-100"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-sage-200 text-charcoal-800">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-sage-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar name={user.name} size="sm" />
                <div className="text-xs">
                  <p className="font-medium text-charcoal-900">{user.name}</p>
                  <p className="text-charcoal-500">{user.email}</p>
                </div>
              </div>
              {onSignOut && (
                <button
                  onClick={onSignOut}
                  className="text-xs text-status-error-text font-medium flex items-center gap-1 p-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="hidden md:flex h-16 bg-white border-b border-sage-200 px-6 items-center justify-between sticky top-0 z-20">
          <div>
            {breadcrumbs ? (
              <Breadcrumbs items={breadcrumbs} />
            ) : (
              <div className="text-xs font-display font-medium text-charcoal-500 uppercase tracking-wider">
                ReLoop Portal / <span className="text-forest-900 font-bold">{roleTitle}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="p-2 rounded-md text-charcoal-500 hover:text-forest-900 hover:bg-sage-100 transition-colors relative"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-forest-700" />
            </button>
            <div className="h-4 w-px bg-sage-200" />
            <Link
              href="/"
              className="text-xs font-display font-medium text-charcoal-600 hover:text-forest-700 transition-colors flex items-center gap-1"
            >
              <span>Back to site</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-20 md:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}

