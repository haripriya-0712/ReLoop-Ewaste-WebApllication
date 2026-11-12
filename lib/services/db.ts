import {
  RefurbishedProduct,
  BulkLot,
  RecyclingRecord,
  Category,
  PickupRequest,
  PickupStatusHistory,
  EwasteSubmission,
  SubmissionItem,
  Inspection,
} from "@/types/database";

// Seeded Categories
export const SEED_CATEGORIES: Category[] = [
  {
    id: "c-1",
    name: "Laptops & Notebooks",
    slug: "laptops",
    description: "Enterprise laptops, ultrabooks, MacBooks, and mobile workstations",
    icon_name: "laptop",
    is_active: true,
  },
  {
    id: "c-2",
    name: "Smartphones & Tablets",
    slug: "smartphones",
    description: "Handheld mobile devices, iPads, and Android tablets",
    icon_name: "smartphone",
    is_active: true,
  },
  {
    id: "c-3",
    name: "Desktops & Workstations",
    slug: "desktops",
    description: "Tower PCs, all-in-ones, mini desktops, and server chassis",
    icon_name: "monitor",
    is_active: true,
  },
  {
    id: "c-4",
    name: "Audio & Peripherals",
    slug: "accessories",
    description: "Headphones, monitors, docking stations, and mechanical keyboards",
    icon_name: "headphones",
    is_active: true,
  },
];

// Seeded Refurbished Products (Section 5.2)
export const SEED_PRODUCTS: RefurbishedProduct[] = [
  {
    id: "prod-1",
    title: 'Lenovo ThinkPad T490 (14" FHD / Core i5 8th Gen / 16GB / 512GB NVMe)',
    slug: "lenovo-thinkpad-t490-i5-16gb",
    brand: "Lenovo",
    model: "ThinkPad T490",
    condition_grade: "A",
    specs: {
      Processor: "Intel Core i5-8365U vPro (4 Cores / 8 Threads)",
      Memory: "16GB DDR4 2666MHz",
      Storage: "512GB NVMe PCIe M.2 SSD",
      Display: '14.0" FHD (1920 x 1080) IPS Anti-Glare',
      Graphics: "Intel UHD Graphics 620",
      Battery: "57Wh Internal Dual-Battery (100% Tested Capacity)",
      OS: "Windows 11 Pro 64-bit Genuine",
    },
    refurbishment_history:
      "Intake bench testing identified minor hinge stiffness and a worn trackpad. Installed brand-new OEM hinge bracket and upgraded glass trackpad. Applied Arctic MX-4 thermal paste on copper heatpipe. Completed 12-hour continuous MemTest86 and Prime95 thermal load test with zero throttling.",
    original_price: 82000,
    selling_price: 24999,
    warranty_months: 12,
    inventory_count: 3,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "prod-2",
    title: 'Dell Latitude 5400 Business Notebook (14" / Core i5 / 8GB / 256GB SSD)',
    slug: "dell-latitude-5400-i5-8gb",
    brand: "Dell",
    model: "Latitude 5400",
    condition_grade: "B",
    specs: {
      Processor: "Intel Core i5-8265U",
      Memory: "8GB DDR4 (Expandable to 32GB)",
      Storage: "256GB M.2 PCIe NVMe SSD",
      Display: '14.0" HD Anti-Glare',
      Battery: "68Wh ExpressCharge (92% Health)",
      OS: "Windows 11 Pro",
    },
    refurbishment_history:
      "Ultrasonic bath cleaning of thermal fin stack and fan blades. Replaced missing bottom chassis rubber feet. Battery diagnostics verified 92% health retaining >5 hours runtime. 100% key-switch actuation verified on spill-resistant keyboard.",
    original_price: 68000,
    selling_price: 18500,
    warranty_months: 6,
    inventory_count: 5,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "prod-3",
    title: 'Apple iPad 8th Gen (10.2" Retina / 32GB Wi-Fi / Space Grey)',
    slug: "apple-ipad-8th-gen-32gb",
    brand: "Apple",
    model: "iPad 8th Gen",
    condition_grade: "A",
    specs: {
      Processor: "A12 Bionic with Neural Engine",
      Storage: "32GB Flash Storage",
      Display: '10.2" Retina Display (2160 x 1620)',
      Cameras: "8MP Back Camera, 1.2MP FaceTime HD",
      Battery: "32.4Wh Battery (96% Health)",
    },
    refurbishment_history:
      "Multi-point digitizer grid test passed with zero dead touch zones. Restored factory firmware to latest iPadOS 17. Ultrasonic audio grill cleaning. Clean cosmetic casing with minor microscopic micro-abrasion near headphone jack.",
    original_price: 31900,
    selling_price: 15499,
    warranty_months: 6,
    inventory_count: 2,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80",
    ],
  },
];

// Seeded Wholesale Bulk Lots (Vendor Portal - Section 7.4)
export const SEED_BULK_LOTS: BulkLot[] = [
  {
    id: "lot-1",
    lot_number: "LOT-2026-08",
    title: "Bulk Laptop Motherboard & Display Lot (15 Mixed Units)",
    slug: "bulk-laptop-lot-15-units",
    total_units: 15,
    available_units: 15,
    min_purchase_qty: 1,
    bulk_price: 38000,
    condition_summary:
      "Damaged chassis or fractured hinge mounts uneconomical for consumer refurbishment. Diagnostic bench results: 12 logic boards boot to BIOS; 9 FHD LCD screens tested functional with no lines.",
    salvageable_components: [
      "12x Intel Core i5/i7 Logic Boards",
      '9x 14" FHD Matte LCD Panels',
      "15x Intel AC-WiFi Mini-PCIe Cards",
      "14x Keyboard Assemblies",
      "Copper Heatpipe Assemblies",
    ],
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "lot-2",
    lot_number: "LOT-2026-09",
    title: "Mini PC & Desktop Workstation Chassis Lot (8 Units)",
    slug: "desktop-chassis-lot-8-units",
    total_units: 8,
    available_units: 8,
    min_purchase_qty: 1,
    bulk_price: 24500,
    condition_summary:
      "HP ProDesk and Dell OptiPlex Small Form Factor units with failed internal power supply units. Sockets, motherboards, and DDR4 RAM slots verified operational under test bench power.",
    salvageable_components: [
      "8x Intel Socketed CPUs (i5-8500 / i5-9500)",
      "16x 8GB DDR4 Desktop RAM Sticks",
      "8x SFF Proprietary Motherboards",
      "Front I/O Harnesses & Power Switches",
    ],
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80",
    ],
  },
];

// Seeded Certified Recycling Manifests
export const SEED_RECYCLING_RECORDS: RecyclingRecord[] = [
  {
    id: "rcy-1",
    manifest_number: "RCY-MAN-2026-041",
    partner_id: "r0000000-0000-0000-0000-000000000001",
    material_type: "High-Grade E-Waste Shred (PCBs & Gold Pins)",
    weight_kg: 420.5,
    total_units: 180,
    status: "certified",
    dispatch_date: "2026-10-15",
    completion_date: "2026-10-24",
    is_demo: true,
  },
  {
    id: "rcy-2",
    manifest_number: "RCY-MAN-2026-042",
    partner_id: "r0000000-0000-0000-0000-000000000001",
    material_type: "Lithium-Ion Swollen Cells & CRT Glass",
    weight_kg: 165.2,
    total_units: 95,
    status: "in_transit",
    dispatch_date: "2026-11-08",
    is_demo: true,
  },
];

// Data access helpers
export async function getCategories(): Promise<Category[]> {
  return SEED_CATEGORIES;
}

export async function getStoreProducts(): Promise<RefurbishedProduct[]> {
  return SEED_PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<RefurbishedProduct | null> {
  return SEED_PRODUCTS.find((p) => p.slug === slug) || null;
}

export async function getBulkLots(): Promise<BulkLot[]> {
  return SEED_BULK_LOTS;
}

export async function getBulkLotBySlug(slug: string): Promise<BulkLot | null> {
  return SEED_BULK_LOTS.find((l) => l.slug === slug) || null;
}

export async function getRecyclingRecords(): Promise<RecyclingRecord[]> {
  return SEED_RECYCLING_RECORDS;
}

