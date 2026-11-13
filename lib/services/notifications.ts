import { NotificationItem, NotificationType, UserRole } from "@/types/database";

const NOTIFICATIONS_STORAGE_KEY = "reloop_notifications";

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    recipient_role: "customer",
    recipient_name: "Priya Sharma",
    title: "Valuation Payout Disbursed",
    message: "₹4,500 has been transferred to your UPI ID priya.sharma@okhdfcbank for ThinkPad T480 (RL-PK-88102).",
    type: "payment_processed",
    link_url: "/track?ref=RL-PK-88102",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-06T15:15:00Z",
  },
  {
    id: "notif-2",
    recipient_role: "customer",
    recipient_name: "Arun Verma",
    title: "Diagnostic Assessment Ready",
    message: "Bench evaluation complete for Samsung Galaxy S9 (RL-PK-88105). Binding offer of ₹1,800 is awaiting your decision.",
    type: "offer_received",
    link_url: "/track?ref=RL-PK-88105",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-07T14:30:00Z",
  },
  {
    id: "notif-3",
    recipient_role: "vendor",
    recipient_name: "Kavita Electronics",
    title: "Bulk Lot Quotation Approved",
    message: "ReLoop Administrator responded to your quotation RL-QT-2026-091 for LOT-2026-08 at ₹12,500. Ready to convert to Purchase Order.",
    type: "vendor_quotation_ready",
    link_url: "/vendor/dashboard",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-11T14:35:00Z",
  },
  {
    id: "notif-4",
    recipient_role: "collection_staff",
    recipient_name: "Rajesh Kumar",
    title: "New Doorstep Route Assignment",
    message: "Pickup RL-PK-88109 (Sony Bravia TV & iPad) in Koramangala assigned to your EV Van KA-01-EV-4421.",
    type: "pickup_assigned",
    link_url: "/staff/dashboard",
    is_read: true,
    is_demo: true,
    created_at: "2026-11-12T08:00:00Z",
  },
  {
    id: "notif-5",
    recipient_role: "admin",
    recipient_name: "Dr. Vikram Seth",
    title: "High-Priority Vendor Registration",
    message: "New vendor 'Apex Chip-Level Diagnostics' submitted GSTIN 27AABCA9012K1ZY for wholesale lot verification.",
    type: "system_alert",
    link_url: "/admin/vendors",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-13T09:15:00Z",
  },
  {
    id: "notif-6",
    recipient_role: "customer",
    recipient_name: "Vikram Patel",
    title: "Doorstep Custody Barcode Sealed",
    message: "Your 2 laptops were safely sealed in tamper-evident bag #REL-BC-9912 by courier Amit Sharma.",
    type: "pickup_completed",
    link_url: "/track?ref=RL-PK-88112",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-13T14:48:00Z",
  },
  {
    id: "notif-7",
    recipient_role: "customer",
    recipient_name: "Neha Gupta",
    title: "Received at Regional Facility Hub",
    message: "Your Galaxy S20+ & iPad Mini arrived at Whitefield Hub. Diagnostic testing will commence within 2 hours.",
    type: "inspection_finished",
    link_url: "/track?ref=RL-PK-88115",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-13T13:35:00Z",
  },
  {
    id: "notif-8",
    recipient_role: "collection_staff",
    recipient_name: "Amit Sharma",
    title: "Emergency Hazmat Battery Request",
    message: "Pickup RL-PK-88119 in Palm Meadows contains swollen power bank cells. Use fire-retardant pouch #LiPo-04.",
    type: "system_alert",
    link_url: "/staff/dashboard",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-13T18:05:00Z",
  },
  {
    id: "notif-9",
    recipient_role: "admin",
    recipient_name: "Dr. Vikram Seth",
    title: "CPCB Electronic Manifest Certified",
    message: "Manifest RCY-MAN-2026-041 (420.5 kg shredded PCBs) certified by EcoSmelt Global with zero-landfill confirmation.",
    type: "system_alert",
    link_url: "/admin/recycling",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-13T16:45:00Z",
  },
  {
    id: "notif-10",
    recipient_role: "vendor",
    recipient_name: "Silicon Tech Hub",
    title: "B2B GST Tax Invoice Ready",
    message: "Formal GST tax invoice INV-2026-0043 for LOT-2026-10 is available for immediate PDF download.",
    type: "order_dispatched",
    link_url: "/vendor/dashboard",
    is_read: false,
    is_demo: true,
    created_at: "2026-11-13T14:35:00Z",
  },
];

export function getStoredNotifications(): NotificationItem[] {
  if (typeof window === "undefined") return INITIAL_NOTIFICATIONS;
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_NOTIFICATIONS;
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
}

export function saveStoredNotifications(notifs: NotificationItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifs));
    window.dispatchEvent(new Event("reloop_notifications_updated"));
  } catch (err) {
    console.error("Failed to save notifications to localStorage", err);
  }
}

export async function getNotifications(role?: string): Promise<NotificationItem[]> {
  const all = getStoredNotifications();
  if (role) {
    return all.filter((n) => n.recipient_role === role || n.recipient_role === "all");
  }
  return all;
}

export async function markAsRead(id: string): Promise<void> {
  const notifs = getStoredNotifications();
  const target = notifs.find((n) => n.id === id);
  if (target) {
    target.is_read = true;
    saveStoredNotifications(notifs);
  }
}

export async function markAllAsRead(role?: string): Promise<void> {
  const notifs = getStoredNotifications();
  notifs.forEach((n) => {
    if (!role || n.recipient_role === role || n.recipient_role === "all") {
      n.is_read = true;
    }
  });
  saveStoredNotifications(notifs);
}

export interface CreateNotificationInput {
  recipientRole: UserRole | "all";
  recipientName?: string;
  title: string;
  message: string;
  type: NotificationType;
  linkUrl?: string;
}

export async function dispatchNotification(input: CreateNotificationInput): Promise<NotificationItem> {
  const notifs = getStoredNotifications();
  const newNotif: NotificationItem = {
    id: `notif-${Date.now()}`,
    recipient_role: input.recipientRole,
    recipient_name: input.recipientName,
    title: input.title,
    message: input.message,
    type: input.type,
    link_url: input.linkUrl,
    is_read: false,
    is_demo: true,
    created_at: new Date().toISOString(),
  };

  notifs.unshift(newNotif);
  saveStoredNotifications(notifs);
  return newNotif;
}

