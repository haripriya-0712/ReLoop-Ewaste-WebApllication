import {
  Sliders,
  RefreshCw,
  Truck,
  Building2,
  Users,
  PackageCheck,
  ShieldCheck,
  Cpu,
  Recycle,
  FileText,
  CreditCard,
  Bell,
  BarChart3,
} from "lucide-react";
import { NavLinkItem } from "@/components/layout/DashboardShell";

export function getAdminNavItems(pendingVendorsCount: number = 2, pendingSubmissionsCount: number = 1): NavLinkItem[] {
  return [
    { label: "Overview & Analytics", href: "/admin/dashboard", icon: Sliders },
    {
      label: "Submissions & Pickups",
      href: "/admin/submissions",
      icon: RefreshCw,
      badge: pendingSubmissionsCount > 0 ? `${pendingSubmissionsCount}` : undefined,
    },
    { label: "Collection Staff", href: "/admin/staff", icon: Truck },
    {
      label: "Vendor Verification",
      href: "/admin/vendors",
      icon: Building2,
      badge: pendingVendorsCount > 0 ? `${pendingVendorsCount}` : undefined,
    },
    { label: "User Management", href: "/admin/users", icon: Users },
    { label: "Inspections & Routing", href: "/admin/inspections", icon: PackageCheck },
    { label: "Refurbishment & Store", href: "/admin/refurbishment", icon: ShieldCheck },
    { label: "Bulk Lots & Inventory", href: "/admin/bulk-lots", icon: Cpu },
    { label: "Recycling Records", href: "/admin/recycling", icon: Recycle },
    { label: "Payments & Payouts", href: "/admin/payments", icon: CreditCard },
    { label: "Notifications", href: "/admin/notifications", icon: Bell },
    { label: "Circular Reports", href: "/admin/reports", icon: BarChart3 },
    { label: "Audit Logs", href: "/admin/audit-logs", icon: FileText },
  ];
}

