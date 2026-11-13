import {
  BulkLot,
  VendorQuotation,
  VendorOrder,
  VendorOrderStatus,
  VendorProfile,
} from "@/types/database";
import { createdBulkLotCandidates, BulkLotCandidate } from "@/lib/services/inspections";
import { SEED_BULK_LOTS } from "@/lib/services/db";

export interface VendorInvoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  orderNumber: string;
  vendorId: string;
  vendorName: string;
  vendorGst: string;
  vendorAddress: string;
  lotId: string;
  lotNumber: string;
  lotTitle: string;
  unitsPurchased: number;
  unitPrice: number;
  subtotal: number;
  cgst: number;
  sgst: number;
  totalAmount: number;
  issueDate: string;
  paymentMode: "demo";
  is_demo: boolean;
}

// Initial Seed Bulk Lots (extending the DB seeds with additional wholesale lots)
const INITIAL_BULK_LOTS: BulkLot[] = [
  ...SEED_BULK_LOTS,
  {
    id: "lot-3",
    lot_number: "LOT-2026-10",
    title: "Smartphone Logic Board & Camera Recovery Lot (25 Mixed Units)",
    slug: "smartphone-logic-board-lot-25-units",
    total_units: 25,
    available_units: 25,
    min_purchase_qty: 1,
    bulk_price: 32000,
    condition_summary:
      "Customer trade-ins with cracked OLED displays or damaged digitizers. All logic boards bench-tested: 21 boot to OS/fastboot, 23 rear camera modules fully intact with OIS operational.",
    salvageable_components: [
      "14x Qualcomm Snapdragon 845/855 Mainboards",
      "7x Apple A12/A13 Bionic Logic Boards",
      "23x Optical Image Stabilized (OIS) Camera Modules",
      "25x Haptic Vibration Engines & Microphones",
      "20x Fast Charging Sub-Boards",
    ],
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "lot-4",
    lot_number: "LOT-2026-11",
    title: "Tablet Display Digitizers & Chassis Lot (10 Mixed Units)",
    slug: "tablet-display-lot-10-units",
    total_units: 10,
    available_units: 10,
    min_purchase_qty: 1,
    bulk_price: 18500,
    condition_summary:
      "Apple iPad 7th/8th Gen and Samsung Galaxy Tab A units with depleted or swollen batteries safely extracted. Digitizers and aluminum backplates tested clean.",
    salvageable_components: [
      "8x 10.2-inch Retina LCD Digitizer Assemblies",
      "10x Aluminum Precision Enclosures",
      "10x Lightning & USB-C Port Ribbon Cables",
      "Stereo Speaker Modules & Antennas",
    ],
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "lot-5",
    lot_number: "LOT-2026-12",
    title: "ThinkPad T480/T490 Keyboard & Trackpad Assemblies (20 Units)",
    slug: "thinkpad-keyboard-assemblies-20-units",
    total_units: 20,
    available_units: 20,
    min_purchase_qty: 1,
    bulk_price: 16000,
    condition_summary:
      "Original OEM backlit keyboards harvested from off-lease corporate enterprise units. Key switches individually tested on USB controller board. Trackpoint nubs and clickpads 100% operational.",
    salvageable_components: [
      "18x Genuine OEM ThinkPad Backlit Keyboards",
      "20x Dual-Button Synaptics Touchpads",
      "15x Trackpoint Rubber Caps & Sensor Stems",
      "Keyboard Ribbon Interconnects",
    ],
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "lot-6",
    lot_number: "LOT-2026-13",
    title: "MacBook Unibody Aluminum Topcase & Battery Trays (12 Units)",
    slug: "macbook-unibody-topcases-12-units",
    total_units: 12,
    available_units: 12,
    min_purchase_qty: 1,
    bulk_price: 28000,
    condition_summary:
      "Precision CNC anodized aluminum topcases for MacBook Pro 13-inch and Air models (2018–2020). Depleted batteries safely removed without chassis deformation.",
    salvageable_components: [
      "12x Anodized Space Grey/Silver Topcases",
      "10x Force Touch Trackpad Assemblies",
      "12x Internal Audio Speaker Pairs",
      "Battery Isolator Bracket Screws & Magnets",
    ],
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "lot-7",
    lot_number: "LOT-2026-14",
    title: "Enterprise DDR4 ECC Server RAM & Xeon Processor Lot (30 Units)",
    slug: "server-ecc-ram-xeon-harvest-30-units",
    total_units: 30,
    available_units: 30,
    min_purchase_qty: 1,
    bulk_price: 42000,
    condition_summary:
      "Harvested from decommissioned Dell PowerEdge R640 and HPE ProLiant Gen10 rack servers. Clean contact pins with zero corrosion. Gold finger plating intact.",
    salvageable_components: [
      "24x Samsung/SK Hynix 16GB DDR4-2666MHz ECC Registered DIMMs",
      "6x Intel Xeon Silver 4110 / 4210 LGA3647 Processors",
      "Anti-Static Sealed Transport Trays",
    ],
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "lot-8",
    lot_number: "LOT-2026-15",
    title: "Pure Electrolytic Copper Deflection Yokes & Transformer Coils (45 kg)",
    slug: "copper-deflection-yokes-45kg",
    total_units: 1,
    available_units: 1,
    min_purchase_qty: 1,
    bulk_price: 19500,
    condition_summary:
      "Heavy industrial coil bundle extracted from monitor deflection assemblies and switch-mode power supplies. Stripped of ferrite cores, 99.2% copper purity test certified.",
    salvageable_components: [
      "45 kg Pure Copper Enamelled Winding Wire",
      "High Thermal Conductivity Scrap",
      "Direct Secondary Smelting Ingot Grade",
    ],
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
    ],
  },
];

// Initial Seed Vendor Profile
export const CURRENT_VENDOR_PROFILE: VendorProfile = {
  id: "v0000000-0000-0000-0000-000000000001",
  business_name: "Kavita Electronics & Micro-Soldering Lab",
  registration_no: "29AAEC1029F1Z2",
  business_type: "Component Recovery & PCB Repair",
  phone: "+91 98450 88219",
  address: "#18, 1st Cross, S.P. Road Electronics Hub",
  city: "Bengaluru",
  state: "Karnataka",
  postal_code: "560002",
  verification_status: "verified",
  verification_notes: "GST verified on MCA portal. Authorized for wholesale parts recovery.",
  verified_by: "Dr. Vikram Seth",
  verified_at: "2026-11-10T11:00:00Z",
  is_demo: true,
  created_at: "2026-11-01T09:00:00Z",
  updated_at: "2026-11-10T11:00:00Z",
};

// Initial Seed Quotations
const INITIAL_QUOTATIONS: VendorQuotation[] = [
  {
    id: "quote-1",
    reference_no: "RL-QT-2026-091",
    vendor_id: CURRENT_VENDOR_PROFILE.id,
    lot_id: "lot-1",
    requested_units: 5,
    vendor_proposed_price: 12000,
    admin_quoted_price: 12500,
    status: "quoted",
    admin_notes: "Approved special tier pricing for SP Road repair lab. Ready to convert to purchase order.",
    is_demo: true,
    created_at: "2026-11-11T14:30:00Z",
  },
  {
    id: "quote-2",
    reference_no: "RL-QT-2026-092",
    vendor_id: CURRENT_VENDOR_PROFILE.id,
    lot_id: "lot-2",
    requested_units: 3,
    vendor_proposed_price: 9000,
    status: "requested",
    is_demo: true,
    created_at: "2026-11-12T16:15:00Z",
  },
];

// Initial Seed Orders
const INITIAL_ORDERS: VendorOrder[] = [
  {
    id: "vord-1",
    order_number: "RL-VORD-2026-0042",
    vendor_id: CURRENT_VENDOR_PROFILE.id,
    lot_id: "lot-1",
    units_purchased: 2,
    total_amount: 5074, // including 18% GST on unit price
    status: "dispatched",
    payment_mode: "demo",
    is_demo: true,
    created_at: "2026-11-09T10:20:00Z",
  },
  {
    id: "vord-2",
    order_number: "RL-VORD-2026-0043",
    vendor_id: CURRENT_VENDOR_PROFILE.id,
    lot_id: "lot-3",
    units_purchased: 5,
    total_amount: 7552,
    status: "completed",
    payment_mode: "demo",
    is_demo: true,
    created_at: "2026-11-12T14:30:00Z",
  },
  {
    id: "vord-3",
    order_number: "RL-VORD-2026-0044",
    vendor_id: CURRENT_VENDOR_PROFILE.id,
    lot_id: "lot-5",
    units_purchased: 4,
    total_amount: 3776,
    status: "confirmed",
    payment_mode: "demo",
    is_demo: true,
    created_at: "2026-11-13T19:00:00Z",
  },
];

// Initial Seed Invoices
const INITIAL_INVOICES: VendorInvoice[] = [
  {
    id: "inv-1",
    invoiceNumber: "RL-INV-2026-0042",
    orderId: "vord-1",
    orderNumber: "RL-VORD-2026-0042",
    vendorId: CURRENT_VENDOR_PROFILE.id,
    vendorName: "Kavita Electronics & Micro-Soldering Lab",
    vendorGst: "29AAEC1029F1Z2",
    vendorAddress: "#18, 1st Cross, S.P. Road Electronics Hub, Bengaluru 560002",
    lotId: "lot-1",
    lotNumber: "LOT-2026-08",
    lotTitle: "Bulk Laptop Motherboard & Display Lot (15 Mixed Units)",
    unitsPurchased: 2,
    unitPrice: 2150,
    subtotal: 4300,
    cgst: 387,
    sgst: 387,
    totalAmount: 5074,
    issueDate: "2026-11-09T10:25:00Z",
    paymentMode: "demo",
    is_demo: true,
  },
  {
    id: "inv-2",
    invoiceNumber: "RL-INV-2026-0043",
    orderId: "vord-2",
    orderNumber: "RL-VORD-2026-0043",
    vendorId: CURRENT_VENDOR_PROFILE.id,
    vendorName: "Kavita Electronics & Micro-Soldering Lab",
    vendorGst: "29AAEC1029F1Z2",
    vendorAddress: "#18, 1st Cross, S.P. Road Electronics Hub, Bengaluru 560002",
    lotId: "lot-3",
    lotNumber: "LOT-2026-10",
    lotTitle: "Smartphone Logic Board & Camera Recovery Lot (25 Mixed Units)",
    unitsPurchased: 5,
    unitPrice: 1280,
    subtotal: 6400,
    cgst: 576,
    sgst: 576,
    totalAmount: 7552,
    issueDate: "2026-11-12T14:35:00Z",
    paymentMode: "demo",
    is_demo: true,
  },
  {
    id: "inv-3",
    invoiceNumber: "RL-INV-2026-0044",
    orderId: "vord-3",
    orderNumber: "RL-VORD-2026-0044",
    vendorId: CURRENT_VENDOR_PROFILE.id,
    vendorName: "Kavita Electronics & Micro-Soldering Lab",
    vendorGst: "29AAEC1029F1Z2",
    vendorAddress: "#18, 1st Cross, S.P. Road Electronics Hub, Bengaluru 560002",
    lotId: "lot-5",
    lotNumber: "LOT-2026-12",
    lotTitle: "ThinkPad T480/T490 Keyboard & Trackpad Assemblies (20 Units)",
    unitsPurchased: 4,
    unitPrice: 800,
    subtotal: 3200,
    cgst: 288,
    sgst: 288,
    totalAmount: 3776,
    issueDate: "2026-11-13T19:05:00Z",
    paymentMode: "demo",
    is_demo: true,
  },
];

// Storage Keys
const BULK_LOTS_STORAGE_KEY = "reloop_bulk_lots";
const QUOTATIONS_STORAGE_KEY = "reloop_vendor_quotations";
const ORDERS_STORAGE_KEY = "reloop_vendor_orders";
const INVOICES_STORAGE_KEY = "reloop_vendor_invoices";

// --- Bulk Lots Storage Helpers ---
export function getStoredBulkLots(): BulkLot[] {
  if (typeof window === "undefined") return INITIAL_BULK_LOTS;
  try {
    const raw = localStorage.getItem(BULK_LOTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_BULK_LOTS;
  } catch {
    return INITIAL_BULK_LOTS;
  }
}

export function saveStoredBulkLots(lots: BulkLot[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(BULK_LOTS_STORAGE_KEY, JSON.stringify(lots));
    window.dispatchEvent(new Event("reloop_bulk_lots_updated"));
  } catch (err) {
    console.error("Failed to save bulk lots", err);
  }
}

export async function getBulkLots(): Promise<BulkLot[]> {
  return getStoredBulkLots();
}

export async function getBulkLotById(id: string): Promise<BulkLot | null> {
  const lots = getStoredBulkLots();
  return lots.find((l) => l.id === id) || null;
}

export async function getBulkLotBySlug(slug: string): Promise<BulkLot | null> {
  const lots = getStoredBulkLots();
  return lots.find((l) => l.slug === slug) || null;
}

export interface CreateBulkLotInput {
  title: string;
  lot_number?: string;
  total_units: number;
  bulk_price: number;
  min_purchase_qty: number;
  condition_summary: string;
  salvageable_components: string[];
  images?: string[];
  candidate_ids?: string[];
}

export async function createBulkLot(input: CreateBulkLotInput): Promise<BulkLot> {
  const lots = getStoredBulkLots();
  const nextNum = lots.length + 8;
  const lot_number = input.lot_number || `LOT-2026-${nextNum < 10 ? "0" + nextNum : nextNum}`;
  const slug = input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const newLot: BulkLot = {
    id: `lot-${Date.now()}`,
    lot_number,
    title: input.title,
    slug,
    total_units: input.total_units,
    available_units: input.total_units,
    min_purchase_qty: input.min_purchase_qty || 1,
    bulk_price: input.bulk_price,
    condition_summary: input.condition_summary,
    salvageable_components: input.salvageable_components,
    is_published: true,
    is_demo: true,
    images: input.images || [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
    ],
  };

  lots.unshift(newLot);
  saveStoredBulkLots(lots);
  return newLot;
}

export async function toggleBulkLotPublish(id: string, isPublished: boolean): Promise<BulkLot | null> {
  const lots = getStoredBulkLots();
  const lot = lots.find((l) => l.id === id);
  if (!lot) return null;
  lot.is_published = isPublished;
  saveStoredBulkLots(lots);
  return lot;
}

// --- Quotations Helpers ---
export function getStoredQuotations(): VendorQuotation[] {
  if (typeof window === "undefined") return INITIAL_QUOTATIONS;
  try {
    const raw = localStorage.getItem(QUOTATIONS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_QUOTATIONS;
  } catch {
    return INITIAL_QUOTATIONS;
  }
}

export function saveStoredQuotations(quotes: VendorQuotation[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(QUOTATIONS_STORAGE_KEY, JSON.stringify(quotes));
    window.dispatchEvent(new Event("reloop_quotations_updated"));
  } catch (err) {
    console.error("Failed to save quotations", err);
  }
}

export async function getVendorQuotations(vendorId?: string): Promise<VendorQuotation[]> {
  const all = getStoredQuotations();
  if (vendorId) return all.filter((q) => q.vendor_id === vendorId);
  return all;
}

export interface RequestQuotationInput {
  lotId: string;
  requestedUnits: number;
  proposedPrice?: number;
  vendorNotes?: string;
}

export async function submitVendorQuotation(input: RequestQuotationInput): Promise<VendorQuotation> {
  const quotes = getStoredQuotations();
  const refNum = Math.floor(100 + Math.random() * 900);
  const quotation: VendorQuotation = {
    id: `quote-${Date.now()}`,
    reference_no: `RL-QT-2026-${refNum}`,
    vendor_id: CURRENT_VENDOR_PROFILE.id,
    lot_id: input.lotId,
    requested_units: input.requestedUnits,
    vendor_proposed_price: input.proposedPrice,
    status: "requested",
    is_demo: true,
    created_at: new Date().toISOString(),
  };

  quotes.unshift(quotation);
  saveStoredQuotations(quotes);
  return quotation;
}

export async function adminRespondToQuotation(
  quotationId: string,
  quotedPrice: number,
  notes?: string
): Promise<VendorQuotation | null> {
  const quotes = getStoredQuotations();
  const q = quotes.find((it) => it.id === quotationId);
  if (!q) return null;

  q.admin_quoted_price = quotedPrice;
  q.admin_notes = notes;
  q.status = "quoted";
  saveStoredQuotations(quotes);
  return q;
}

export async function adminApproveQuotation(quotationId: string): Promise<VendorQuotation | null> {
  const quotes = getStoredQuotations();
  const q = quotes.find((it) => it.id === quotationId);
  if (!q) return null;

  q.status = "approved";
  saveStoredQuotations(quotes);
  return q;
}

export async function adminRejectQuotation(quotationId: string, notes?: string): Promise<VendorQuotation | null> {
  const quotes = getStoredQuotations();
  const q = quotes.find((it) => it.id === quotationId);
  if (!q) return null;

  q.status = "rejected";
  if (notes) q.admin_notes = notes;
  saveStoredQuotations(quotes);
  return q;
}

// --- Vendor Orders & Invoices Helpers ---
export function getStoredOrders(): VendorOrder[] {
  if (typeof window === "undefined") return INITIAL_ORDERS;
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_ORDERS;
  } catch {
    return INITIAL_ORDERS;
  }
}

export function saveStoredOrders(orders: VendorOrder[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    window.dispatchEvent(new Event("reloop_vendor_orders_updated"));
  } catch (err) {
    console.error("Failed to save orders", err);
  }
}

export function getStoredInvoices(): VendorInvoice[] {
  if (typeof window === "undefined") return INITIAL_INVOICES;
  try {
    const raw = localStorage.getItem(INVOICES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_INVOICES;
  } catch {
    return INITIAL_INVOICES;
  }
}

export function saveStoredInvoices(invoices: VendorInvoice[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(INVOICES_STORAGE_KEY, JSON.stringify(invoices));
    window.dispatchEvent(new Event("reloop_vendor_invoices_updated"));
  } catch (err) {
    console.error("Failed to save invoices", err);
  }
}

export async function getVendorOrders(vendorId?: string): Promise<VendorOrder[]> {
  const all = getStoredOrders();
  if (vendorId) return all.filter((o) => o.vendor_id === vendorId);
  return all;
}

export async function getVendorInvoices(vendorId?: string): Promise<VendorInvoice[]> {
  const all = getStoredInvoices();
  if (vendorId) return all.filter((i) => i.vendorId === vendorId);
  return all;
}

export interface PlaceVendorOrderInput {
  lotId: string;
  unitsPurchased: number;
  unitPrice?: number;
  quotationId?: string;
}

export async function placeVendorOrder(
  input: PlaceVendorOrderInput
): Promise<{ order: VendorOrder; invoice: VendorInvoice }> {
  // 1. Transactional check on available inventory
  const lots = getStoredBulkLots();
  const lot = lots.find((l) => l.id === input.lotId);

  if (!lot) {
    throw new Error("Specified bulk lot does not exist.");
  }

  if (lot.available_units < input.unitsPurchased) {
    throw new Error(
      `Insufficient lot units. Requested: ${input.unitsPurchased}, Available: ${lot.available_units}`
    );
  }

  // Calculate unit price and tax
  const perUnitPrice = input.unitPrice || Math.round(lot.bulk_price / lot.total_units);
  const subtotal = perUnitPrice * input.unitsPurchased;
  const cgst = Math.round(subtotal * 0.09);
  const sgst = Math.round(subtotal * 0.09);
  const totalAmount = subtotal + cgst + sgst;

  // 2. Decrement inventory transactionally
  lot.available_units -= input.unitsPurchased;
  saveStoredBulkLots(lots);

  // 3. Create Vendor Order
  const orderNumber = `RL-VORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const order: VendorOrder = {
    id: `vord-${Date.now()}`,
    order_number: orderNumber,
    vendor_id: CURRENT_VENDOR_PROFILE.id,
    lot_id: lot.id,
    units_purchased: input.unitsPurchased,
    total_amount: totalAmount,
    status: "confirmed",
    payment_mode: "demo",
    is_demo: true,
    created_at: new Date().toISOString(),
  };

  const orders = getStoredOrders();
  orders.unshift(order);
  saveStoredOrders(orders);

  // 4. Create B2B Tax Invoice
  const invoiceNumber = `RL-INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const invoice: VendorInvoice = {
    id: `inv-${Date.now()}`,
    invoiceNumber,
    orderId: order.id,
    orderNumber: order.order_number,
    vendorId: CURRENT_VENDOR_PROFILE.id,
    vendorName: CURRENT_VENDOR_PROFILE.business_name,
    vendorGst: CURRENT_VENDOR_PROFILE.registration_no,
    vendorAddress: `${CURRENT_VENDOR_PROFILE.address}, ${CURRENT_VENDOR_PROFILE.city} ${CURRENT_VENDOR_PROFILE.postal_code}`,
    lotId: lot.id,
    lotNumber: lot.lot_number,
    lotTitle: lot.title,
    unitsPurchased: input.unitsPurchased,
    unitPrice: perUnitPrice,
    subtotal,
    cgst,
    sgst,
    totalAmount,
    issueDate: new Date().toISOString(),
    paymentMode: "demo",
    is_demo: true,
  };

  const invoices = getStoredInvoices();
  invoices.unshift(invoice);
  saveStoredInvoices(invoices);

  // 5. If originating from quotation, mark quotation as approved/completed
  if (input.quotationId) {
    const quotes = getStoredQuotations();
    const q = quotes.find((it) => it.id === input.quotationId);
    if (q) {
      q.status = "confirmed";
      saveStoredQuotations(quotes);
    }
  }

  return { order, invoice };
}

export async function updateVendorOrderStatus(
  orderId: string,
  status: VendorOrderStatus
): Promise<VendorOrder | null> {
  const orders = getStoredOrders();
  const o = orders.find((it) => it.id === orderId);
  if (!o) return null;

  o.status = status;
  saveStoredOrders(orders);
  return o;
}

export async function getDiagnosticCandidates(): Promise<BulkLotCandidate[]> {
  return createdBulkLotCandidates;
}

