import {
  RefurbishedProduct,
  BulkLot,
  RecyclingRecord,
  Category,
  PickupRequest,
  PickupStatus,
  PickupStatusHistory,
  EwasteSubmission,
  SubmissionItem,
  Inspection,
  SubmissionType,
  PaymentStatus,
  ProcessingOutcome,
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
  {
    id: "prod-4",
    title: 'Apple MacBook Pro 13" (Apple M1 Chip / 8GB Unified / 256GB SSD / Space Grey)',
    slug: "apple-macbook-pro-13-m1-256gb",
    brand: "Apple",
    model: 'MacBook Pro 13" M1',
    condition_grade: "A",
    specs: {
      Processor: "Apple M1 (8-core CPU / 8-core GPU / 16-core Neural Engine)",
      Memory: "8GB Unified Memory",
      Storage: "256GB High-Speed Apple NVMe SSD",
      Display: '13.3" Retina Display with True Tone (2560 x 1600 / 500 nits)',
      Battery: "58.2Wh Lithium-Polymer (94% Health, 18 hours video playback)",
      Ports: "Two Thunderbolt / USB 4 ports, 3.5mm headphone jack",
      OS: "macOS Sonoma 14.5 Clean Install",
    },
    refurbishment_history:
      "Disassembled in cleanroom, cleaned active cooling fan with anti-static blower. Flashed clean recovery firmware. Cryptographic erasure performed via Apple Secure Enclave. Passed 24-point Apple Hardware Diagnostic test with zero errors.",
    original_price: 112900,
    selling_price: 52999,
    warranty_months: 6,
    inventory_count: 2,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "prod-5",
    title: 'Lenovo ThinkPad X1 Carbon Gen 7 (14" WQHD / Core i7-8665U / 16GB / 512GB NVMe / 1.09kg)',
    slug: "lenovo-thinkpad-x1-carbon-gen7-i7",
    brand: "Lenovo",
    model: "ThinkPad X1 Carbon Gen 7",
    condition_grade: "A",
    specs: {
      Processor: "Intel Core i7-8665U vPro (Up to 4.80GHz Turbo)",
      Memory: "16GB LPDDR3 2133MHz Soldered",
      Storage: "512GB M.2 PCIe NVMe Opal2 SSD",
      Display: '14.0" WQHD (2560 x 1440) IPS Anti-Glare 300 nits',
      Chassis: "Carbon-Fiber Weave Top & Magnesium Sub-base (1.09 kg)",
      Battery: "51Wh with RapidCharge (91% Tested Health)",
      OS: "Windows 11 Pro Genuine",
    },
    refurbishment_history:
      "Ultrasonic casing de-greasing and fresh Arctic MX-4 thermal compound applied to heatpipe. Replaced internal cooling fan with genuine OEM Delta fan. Passed 24-hour continuous burn-in memory and stress test.",
    original_price: 145000,
    selling_price: 34500,
    warranty_months: 12,
    inventory_count: 4,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "prod-6",
    title: "Samsung Galaxy S21 5G (Phantom Black / 128GB / 120Hz Dynamic AMOLED)",
    slug: "samsung-galaxy-s21-5g-128gb",
    brand: "Samsung",
    model: "Galaxy S21 5G",
    condition_grade: "B",
    specs: {
      Processor: "Exynos 2100 (5nm Octa-core)",
      Memory: "8GB LPDDR5 RAM",
      Storage: "128GB UFS 3.1 High-Speed Storage",
      Display: '6.2" Dynamic AMOLED 2X, 120Hz Adaptive, HDR10+',
      Camera: "64MP Telephoto + 12MP Wide + 12MP Ultra-Wide (8K Video)",
      Battery: "4000mAh (89% Battery Life)",
      OS: "Android 14 with One UI 6.1 Clean Restore",
    },
    refurbishment_history:
      "Intake diagnostics revealed shallow surface micro-scratches on rear cover. Replaced USB-C charging ribbon assembly and loudspeaker module. 100% digitizer multi-touch pass. Camera focus and OIS calibrated on optical test rig.",
    original_price: 69999,
    selling_price: 21999,
    warranty_months: 6,
    inventory_count: 6,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "prod-7",
    title: "Apple iPhone 12 Pro (Pacific Blue / 128GB / Super Retina XDR OLED / Ceramic Shield)",
    slug: "apple-iphone-12-pro-128gb-pacific-blue",
    brand: "Apple",
    model: "iPhone 12 Pro",
    condition_grade: "A",
    specs: {
      Processor: "A14 Bionic chip with Next-Gen Neural Engine",
      Storage: "128GB NVMe",
      Display: '6.1" Super Retina XDR OLED (2532 x 1170, True Tone)',
      Camera: "Pro 12MP camera system (Telephoto, Wide, Ultra Wide) with LiDAR Scanner",
      Battery: "New OEM Equivalent Battery installed (100% Maximum Capacity)",
      WaterResistance: "IP68 Certified Repaired Seal",
      OS: "iOS 17.5 Factory Reset",
    },
    refurbishment_history:
      "Installed brand-new grade-A battery pack (100% health, zero charge cycles). Replaced perimeter water-resistant gasket adhesive seal. True Tone and Face ID sensors verified 100% functional. Cryptographic NIST 800-88 clean factory restore.",
    original_price: 119900,
    selling_price: 38999,
    warranty_months: 6,
    inventory_count: 3,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1603891128711-11b4b03bb138?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "prod-8",
    title: "Google Pixel 6 Pro (Stormy Black / 128GB / Google Tensor / 50MP Triple Camera)",
    slug: "google-pixel-6-pro-128gb",
    brand: "Google",
    model: "Pixel 6 Pro",
    condition_grade: "B",
    specs: {
      Processor: "Google Tensor Titan M2 Security Coprocessor",
      Memory: "12GB LPDDR5 RAM",
      Storage: "128GB UFS 3.1",
      Display: '6.7" QHD+ LTPO OLED 120Hz Smooth Display',
      Camera: "50MP Wide + 48MP Telephoto (4x Optical) + 12MP Ultrawide",
      Battery: "5003mAh (91% Tested Health)",
      OS: "Android 14 Pure Stock Clean Install",
    },
    refurbishment_history:
      "Speaker mesh cleared of lint and debris with fine sonic probe. Re-soldered antenna ground pad for enhanced 5G reception. Minor hairline scuff on camera visor polished out. Battery health diagnostic certified at 91%.",
    original_price: 72000,
    selling_price: 26499,
    warranty_months: 6,
    inventory_count: 3,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "prod-9",
    title: "Dell OptiPlex 7070 Micro Desktop PC (Core i7-9700T / 16GB DDR4 / 512GB PCIe NVMe SSD)",
    slug: "dell-optiplex-7070-micro-i7",
    brand: "Dell",
    model: "OptiPlex 7070 Micro",
    condition_grade: "A",
    specs: {
      Processor: "Intel Core i7-9700T (8 Cores, 2.0GHz up to 4.3GHz)",
      Memory: "16GB DDR4 2666MHz (Dual Channel)",
      Storage: "512GB M.2 PCIe NVMe High-Speed SSD",
      FormFactor: "Ultra-compact 1-liter chassis (18.2 x 3.6 x 17.8 cm)",
      Connectivity: "Dual DisplayPort 1.2, USB Type-C 3.1 Gen 2, Gigabit LAN, Intel WiFi 6",
      Power: "65W External Genuine Dell Power Adapter",
      OS: "Windows 11 Pro 64-bit Genuine",
    },
    refurbishment_history:
      "Replaced CMOS coin cell battery (CR2032). Internal blower fan disassembled, de-dusted, and bearing oiled with silicon lubricant. Applied Noctua NT-H1 thermal compound on CPU lid. 100% port loopback test passed (USB, DisplayPort, Ethernet).",
    original_price: 64000,
    selling_price: 21500,
    warranty_months: 12,
    inventory_count: 5,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80",
    ],
  },
  {
    id: "prod-10",
    title: "Sony WH-1000XM4 Wireless Noise-Cancelling Headphones (Midnight Black / 30h Battery)",
    slug: "sony-wh-1000xm4-noise-cancelling",
    brand: "Sony",
    model: "WH-1000XM4",
    condition_grade: "A",
    specs: {
      NoiseCancelling: "HD Noise Cancelling Processor QN1 & Dual Noise Sensor Technology",
      Drivers: "40mm Dome Type with Liquid Crystal Polymer (LCP) diaphragms",
      BatteryLife: "Up to 30 Hours with ANC On, Fast Charge (10 min = 5 hours)",
      Connectivity: "Bluetooth 5.0 with LDAC, AAC, SBC & Multipoint Pair",
      Microphones: "5 Precise Voice Pickup beamforming microphones",
    },
    refurbishment_history:
      "Installed brand-new plush protein leather earcups and headband cushion. Cleaned ANC feedback microphone ports. Battery load test verified 29.5 hours continuous playback with ANC enabled. Disinfected with medical UV-C sanitization chamber.",
    original_price: 29990,
    selling_price: 14200,
    warranty_months: 6,
    inventory_count: 4,
    is_published: true,
    is_demo: true,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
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

// Rich Pickup Details Model for Phase 4 Tracking
export interface InspectedItemDetail {
  id: string;
  category_id?: string;
  category_name?: string;
  brand: string;
  model_name: string;
  approximate_age_years?: number;
  condition_description: string;
  powers_on: boolean;
  has_charger: boolean;
  serial_number?: string;
  images?: string[];
  inspection?: {
    id: string;
    physical_condition: string;
    power_status: string;
    screen_condition: string;
    battery_condition: string;
    battery_health_percent?: number;
    component_condition: string;
    inspector_notes?: string;
    outcome: ProcessingOutcome;
    outcome_reason: string;
    recommended_offer?: number;
    inspected_at: string;
    inspector_name: string;
  };
}

export interface PickupWithDetails {
  id: string;
  reference_no: string;
  submission_id: string;
  user_id: string;
  customer_name: string;
  contact_phone: string;
  address: {
    street_address: string;
    apartment_suite?: string;
    city: string;
    state: string;
    postal_code: string;
    landmark?: string;
  };
  scheduled_date: string;
  scheduled_time_slot: string;
  status: PickupStatus;
  submission_type: SubmissionType;
  total_items: number;
  items: InspectedItemDetail[];
  history: PickupStatusHistory[];
  final_offer?: number;
  is_offer_accepted?: boolean;
  payout_status: PaymentStatus;
  failure_reason?: string;
  collection_photos?: string[];
  handover_confirmed_at?: string;
  is_demo: boolean;
  assigned_staff_name?: string;
  created_at: string;
  updated_at: string;
}

// Seeded Customer Pickups with Full 8-Status Milestones and Inspection Outcomes
export const SEED_PICKUPS: PickupWithDetails[] = [
  {
    id: "pk-demo-001",
    reference_no: "RL-PK-88102",
    submission_id: "sub-demo-001",
    user_id: "demo-user-customer-001",
    customer_name: "Aarav Sharma",
    contact_phone: "9876543210",
    address: {
      street_address: "402 Palm Grove Enclave, 12th Main Road",
      apartment_suite: "Tower B, Flat 402",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560038",
      landmark: "Opposite Indiranagar Club",
    },
    scheduled_date: "2026-11-05",
    scheduled_time_slot: "09:00 - 12:00 (Morning)",
    status: "completed",
    submission_type: "sell",
    total_items: 2,
    final_offer: 30300,
    is_offer_accepted: true,
    payout_status: "completed",
    is_demo: true,
    assigned_staff_name: "Rajesh Kumar (Field Logistics)",
    created_at: "2026-11-04T10:15:00Z",
    updated_at: "2026-11-08T16:30:00Z",
    items: [
      {
        id: "item-001",
        category_id: "c-1",
        category_name: "Laptops & Notebooks",
        brand: "Apple",
        model_name: "MacBook Air M1 (2020) 8GB / 256GB SSD",
        approximate_age_years: 3,
        condition_description: "Minor edge scuffs, powers on reliably, original 30W USB-C charger included.",
        powers_on: true,
        has_charger: true,
        serial_number: "C02G415UQ6L4",
        images: [
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
        ],
        inspection: {
          id: "insp-001",
          physical_condition: "Minor cosmetic scratches on bottom plate. Display hinge tight and aligned.",
          power_status: "Powers on instantly via AC and battery.",
          screen_condition: "No dead pixels, uniform backlighting, antireflective coating intact.",
          battery_condition: "88% battery health capacity, 342 charge cycles, normal diagnostic state.",
          component_condition: "Logic board clean, zero corrosion markers triggered, USB-C ports tested.",
          inspector_notes:
            "Device qualifies for Grade A Refurbishment after thermal re-pasting and factory OS re-flash. High retail market demand.",
          outcome: "refurbishment",
          outcome_reason: "High economic refurb value; core silicon and Retina panel pristine.",
          recommended_offer: 28500,
          inspected_at: "2026-11-07T11:45:00Z",
          inspector_name: "Kavita Sen (Lead Diagnostics)",
        },
      },
      {
        id: "item-002",
        category_id: "c-2",
        category_name: "Smartphones & Tablets",
        brand: "Samsung",
        model_name: "Galaxy S9 (64GB Midnight Black)",
        approximate_age_years: 6,
        condition_description: "Cracked front glass digitizer, powers on, battery drains quickly, no charger.",
        powers_on: true,
        has_charger: false,
        serial_number: "R58M12998KL",
        images: [
          "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&auto=format&fit=crop&q=80",
        ],
        inspection: {
          id: "insp-002",
          physical_condition: "Spiderweb fracture across front gorilla glass. Back chassis intact.",
          power_status: "Boots into One UI; charging port loose.",
          screen_condition: "AMOLED panel exhibits vertical purple line and fractured digitizer.",
          battery_condition: "Severely degraded (61% remaining capacity, thermal rise under load).",
          component_condition: "Exynos 9810 motherboard, cameras, and rear sensor arrays fully operational.",
          inspector_notes:
            "AMOLED replacement exceeds commercial retail value. Disassembled logic board and sensor modules routed to Bulk Wholesale Lot LOT-2026-08 for repair shops.",
          outcome: "bulk_parts_recovery",
          outcome_reason: "Unviable for consumer refurb; valuable working motherboard & camera module.",
          recommended_offer: 1800,
          inspected_at: "2026-11-07T14:10:00Z",
          inspector_name: "Kavita Sen (Lead Diagnostics)",
        },
      },
    ],
    history: [
      {
        id: "hist-01",
        pickup_id: "pk-demo-001",
        from_status: undefined,
        to_status: "pickup_requested",
        actor_name: "Aarav Sharma (Customer)",
        notes: "Doorstep pickup request submitted with 2 electronics items.",
        created_at: "2026-11-04T10:15:00Z",
      },
      {
        id: "hist-02",
        pickup_id: "pk-demo-001",
        from_status: "pickup_requested",
        to_status: "collection_assigned",
        actor_name: "Priya Nair (Operations Admin)",
        notes: "Route assigned to Indiranagar field collection agent Rajesh Kumar.",
        created_at: "2026-11-04T14:20:00Z",
      },
      {
        id: "hist-03",
        pickup_id: "pk-demo-001",
        from_status: "collection_assigned",
        to_status: "pickup_scheduled",
        actor_name: "System Dispatcher",
        notes: "Pickup scheduled for 2026-11-05 during 09:00 - 12:00 slot. SMS sent to customer.",
        created_at: "2026-11-04T16:00:00Z",
      },
      {
        id: "hist-04",
        pickup_id: "pk-demo-001",
        from_status: "pickup_scheduled",
        to_status: "picked_up",
        actor_name: "Rajesh Kumar (Field Logistics)",
        notes: "Items verified at customer doorstep. Barcode tags RL-DEV-001 and RL-DEV-002 applied.",
        created_at: "2026-11-05T10:45:00Z",
      },
      {
        id: "hist-05",
        pickup_id: "pk-demo-001",
        from_status: "picked_up",
        to_status: "received_at_facility",
        actor_name: "Hub Intake Scanner",
        notes: "Intake scanned at ReLoop Central Sorting & Diagnostic Hub (Peenya, Bengaluru).",
        created_at: "2026-11-05T15:20:00Z",
      },
      {
        id: "hist-06",
        pickup_id: "pk-demo-001",
        from_status: "received_at_facility",
        to_status: "inspection",
        actor_name: "Kavita Sen (Lead Diagnostics)",
        notes: "Hardware bench testing initiated. Multi-point hardware diagnostics underway.",
        created_at: "2026-11-07T09:30:00Z",
      },
      {
        id: "hist-07",
        pickup_id: "pk-demo-001",
        from_status: "inspection",
        to_status: "processing",
        actor_name: "System Routing Engine",
        notes: "Inspection finalized. Customer accepted verified offer of ₹30,300. Devices routed to Refurbishment and Parts Recovery.",
        created_at: "2026-11-08T11:00:00Z",
      },
      {
        id: "hist-08",
        pickup_id: "pk-demo-001",
        from_status: "processing",
        to_status: "completed",
        actor_name: "Finance & Accounts",
        notes: "IMPS payout of ₹30,300 dispatched to customer bank account. Process closed.",
        created_at: "2026-11-08T16:30:00Z",
      },
    ],
  },
  {
    id: "pk-demo-002",
    reference_no: "RL-PK-88105",
    submission_id: "sub-demo-002",
    user_id: "demo-user-customer-001",
    customer_name: "Aarav Sharma",
    contact_phone: "9876543210",
    address: {
      street_address: "402 Palm Grove Enclave, 12th Main Road",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560038",
    },
    scheduled_date: "2026-11-12",
    scheduled_time_slot: "13:00 - 16:00 (Afternoon)",
    status: "inspection",
    submission_type: "sell",
    total_items: 1,
    payout_status: "pending",
    is_demo: true,
    assigned_staff_name: "Rajesh Kumar (Field Logistics)",
    created_at: "2026-11-10T09:00:00Z",
    updated_at: "2026-11-12T14:45:00Z",
    items: [
      {
        id: "item-003",
        category_id: "c-1",
        category_name: "Laptops & Notebooks",
        brand: "Dell",
        model_name: "XPS 15 9570 (Core i7 8th Gen / 16GB / 512GB)",
        approximate_age_years: 5,
        condition_description: "Powers on, heavy fan buzzing sound, charger included.",
        powers_on: true,
        has_charger: true,
        serial_number: "3FK92M2",
        images: [
          "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80",
        ],
        inspection: {
          id: "insp-003",
          physical_condition: "Chassis clean, minor palmrest wear.",
          power_status: "Powers on, diagnostic error code on fan bearing.",
          screen_condition: "4K UHD touch panel operational with no scratches.",
          battery_condition: "54Wh remaining of 97Wh design capacity (55% health).",
          component_condition: "Left cooling fan bearing worn out; motherboard and GPU test healthy.",
          inspector_notes: "Bench diagnostics underway. Technician testing fan replacement feasibility.",
          outcome: "refurbishment",
          outcome_reason: "Premium display and chassis; fan replacement cost estimated under ₹1,200.",
          recommended_offer: 21500,
          inspected_at: "2026-11-12T14:30:00Z",
          inspector_name: "Imran Siddiqui (Senior Technician)",
        },
      },
    ],
    history: [
      {
        id: "hist-11",
        pickup_id: "pk-demo-002",
        to_status: "pickup_requested",
        actor_name: "Aarav Sharma (Customer)",
        notes: "Pickup request initiated.",
        created_at: "2026-11-10T09:00:00Z",
      },
      {
        id: "hist-12",
        pickup_id: "pk-demo-002",
        from_status: "pickup_requested",
        to_status: "collection_assigned",
        actor_name: "Operations Dispatch",
        notes: "Assigned to Rajesh Kumar.",
        created_at: "2026-11-10T12:00:00Z",
      },
      {
        id: "hist-13",
        pickup_id: "pk-demo-002",
        from_status: "collection_assigned",
        to_status: "pickup_scheduled",
        actor_name: "System",
        notes: "Scheduled for 2026-11-12.",
        created_at: "2026-11-10T15:00:00Z",
      },
      {
        id: "hist-14",
        pickup_id: "pk-demo-002",
        from_status: "pickup_scheduled",
        to_status: "picked_up",
        actor_name: "Rajesh Kumar",
        notes: "Device collected and sealed in anti-static transit bag.",
        created_at: "2026-11-12T13:30:00Z",
      },
      {
        id: "hist-15",
        pickup_id: "pk-demo-002",
        from_status: "picked_up",
        to_status: "received_at_facility",
        actor_name: "Facility Receiver",
        notes: "Received at central facility and routed to hardware diagnostic bay 3.",
        created_at: "2026-11-12T14:00:00Z",
      },
      {
        id: "hist-16",
        pickup_id: "pk-demo-002",
        from_status: "received_at_facility",
        to_status: "inspection",
        actor_name: "Imran Siddiqui",
        notes: "Hardware diagnostic examination in progress.",
        created_at: "2026-11-12T14:30:00Z",
      },
    ],
  },
  {
    id: "pk-demo-003",
    reference_no: "RL-PK-88109",
    submission_id: "sub-demo-003",
    user_id: "demo-user-customer-001",
    customer_name: "Aarav Sharma",
    contact_phone: "9876543210",
    address: {
      street_address: "402 Palm Grove Enclave, 12th Main Road",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560038",
    },
    scheduled_date: "2026-11-14",
    scheduled_time_slot: "09:00 - 12:00 (Morning)",
    status: "pickup_scheduled",
    submission_type: "donate",
    total_items: 2,
    payout_status: "completed",
    is_demo: true,
    assigned_staff_name: "Rajesh Kumar (Field Logistics)",
    created_at: "2026-11-12T11:00:00Z",
    updated_at: "2026-11-12T15:00:00Z",
    items: [
      {
        id: "item-004",
        category_id: "c-4",
        category_name: "Audio & Peripherals",
        brand: "Samsung / Dell",
        model_name: "Legacy CRT Monitor & Heavy Transformers",
        approximate_age_years: 15,
        condition_description: "Non-functional, heavy chassis, zero power response, free donation for responsible recycling.",
        powers_on: false,
        has_charger: false,
        images: [],
      },
    ],
    history: [
      {
        id: "hist-21",
        pickup_id: "pk-demo-003",
        to_status: "pickup_requested",
        actor_name: "Aarav Sharma (Customer)",
        notes: "Free responsible donation pickup requested.",
        created_at: "2026-11-12T11:00:00Z",
      },
      {
        id: "hist-22",
        pickup_id: "pk-demo-003",
        from_status: "pickup_requested",
        to_status: "collection_assigned",
        actor_name: "Priya Nair",
        notes: "Assigned to heavy e-waste transport van operated by Rajesh Kumar.",
        created_at: "2026-11-12T13:30:00Z",
      },
      {
        id: "hist-23",
        pickup_id: "pk-demo-003",
        from_status: "collection_assigned",
        to_status: "pickup_scheduled",
        actor_name: "System Dispatcher",
        notes: "Scheduled for doorstep arrival on 2026-11-14 during 09:00 - 12:00 slot.",
        created_at: "2026-11-12T15:00:00Z",
      },
    ],
  },
  {
    id: "pk-demo-004",
    reference_no: "RL-PK-88112",
    submission_id: "sub-demo-004",
    user_id: "demo-user-customer-001",
    customer_name: "Vikram Patel",
    contact_phone: "9845012345",
    address: {
      street_address: "Flat 12B, Prestige Cyber Towers, Outer Ring Road",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560103",
    },
    scheduled_date: "2026-11-13",
    scheduled_time_slot: "14:00 - 17:00 (Afternoon)",
    status: "picked_up",
    submission_type: "sell",
    total_items: 2,
    payout_status: "pending",
    is_demo: true,
    assigned_staff_name: "Amit Sharma (Fleet Courier)",
    created_at: "2026-11-12T16:00:00Z",
    updated_at: "2026-11-13T14:45:00Z",
    items: [
      {
        id: "item-005",
        category_id: "c-1",
        category_name: "Laptops & Notebooks",
        brand: "Dell",
        model_name: "Latitude 7490",
        approximate_age_years: 4,
        condition_description: "Minor lid scuff, boots cleanly, charger included.",
        powers_on: true,
        has_charger: true,
        images: ["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80"],
      },
      {
        id: "item-006",
        category_id: "c-1",
        category_name: "Laptops & Notebooks",
        brand: "HP",
        model_name: "ProBook 450 G5",
        approximate_age_years: 5,
        condition_description: "Worn battery, missing 2 bottom screws, powers on AC.",
        powers_on: true,
        has_charger: true,
        images: ["https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80"],
      },
    ],
    history: [
      {
        id: "hist-24",
        pickup_id: "pk-demo-004",
        to_status: "pickup_requested",
        actor_name: "Vikram Patel",
        notes: "Intake request submitted for valuation.",
        created_at: "2026-11-12T16:00:00Z",
      },
      {
        id: "hist-25",
        pickup_id: "pk-demo-004",
        from_status: "pickup_requested",
        to_status: "collection_assigned",
        actor_name: "Logistics Dispatch",
        notes: "Assigned to courier Amit Sharma.",
        created_at: "2026-11-13T09:15:00Z",
      },
      {
        id: "hist-26",
        pickup_id: "pk-demo-004",
        from_status: "collection_assigned",
        to_status: "pickup_scheduled",
        actor_name: "Amit Sharma",
        notes: "Confirmed slot for 14:00 - 17:00.",
        created_at: "2026-11-13T10:00:00Z",
      },
      {
        id: "hist-27",
        pickup_id: "pk-demo-004",
        from_status: "pickup_scheduled",
        to_status: "picked_up",
        actor_name: "Amit Sharma",
        notes: "Custody verified at doorstep. Bag seal #REL-BC-9912 applied.",
        created_at: "2026-11-13T14:45:00Z",
      },
    ],
  },
  {
    id: "pk-demo-005",
    reference_no: "RL-PK-88115",
    submission_id: "sub-demo-005",
    user_id: "demo-user-customer-001",
    customer_name: "Neha Gupta",
    contact_phone: "9711223344",
    address: {
      street_address: "204 Green Glen Layout, Bellandur",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560103",
    },
    scheduled_date: "2026-11-13",
    scheduled_time_slot: "10:00 - 13:00 (Morning)",
    status: "received_at_facility",
    submission_type: "sell",
    total_items: 2,
    payout_status: "pending",
    is_demo: true,
    assigned_staff_name: "Rajesh Kumar (Field Logistics)",
    created_at: "2026-11-12T14:00:00Z",
    updated_at: "2026-11-13T13:30:00Z",
    items: [
      {
        id: "item-007",
        category_id: "c-2",
        category_name: "Smartphones & Tablets",
        brand: "Samsung",
        model_name: "Galaxy S20+",
        approximate_age_years: 3,
        condition_description: "Cracked rear glass panel, screen intact and functional.",
        powers_on: true,
        has_charger: false,
        images: ["https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop&q=80"],
      },
      {
        id: "item-008",
        category_id: "c-2",
        category_name: "Smartphones & Tablets",
        brand: "Apple",
        model_name: "iPad Mini 4",
        approximate_age_years: 6,
        condition_description: "Degraded battery, clean screen, restored to factory settings.",
        powers_on: true,
        has_charger: true,
        images: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80"],
      },
    ],
    history: [
      {
        id: "hist-28",
        pickup_id: "pk-demo-005",
        to_status: "pickup_requested",
        actor_name: "Neha Gupta",
        created_at: "2026-11-12T14:00:00Z",
      },
      {
        id: "hist-29",
        pickup_id: "pk-demo-005",
        from_status: "pickup_requested",
        to_status: "collection_assigned",
        actor_name: "Priya Nair",
        created_at: "2026-11-12T15:30:00Z",
      },
      {
        id: "hist-30",
        pickup_id: "pk-demo-005",
        from_status: "collection_assigned",
        to_status: "picked_up",
        actor_name: "Rajesh Kumar",
        created_at: "2026-11-13T11:20:00Z",
      },
      {
        id: "hist-31",
        pickup_id: "pk-demo-005",
        from_status: "picked_up",
        to_status: "received_at_facility",
        actor_name: "Hub Receiving Clerk",
        notes: "Scanned into Intake Bin #B-14 at Whitefield facility.",
        created_at: "2026-11-13T13:30:00Z",
      },
    ],
  },
  {
    id: "pk-demo-006",
    reference_no: "RL-PK-88119",
    submission_id: "sub-demo-006",
    user_id: "demo-user-customer-001",
    customer_name: "Rohan Mehta",
    contact_phone: "9988776655",
    address: {
      street_address: "Villa 45, Palm Meadows, Whitefield",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560066",
    },
    scheduled_date: "2026-11-15",
    scheduled_time_slot: "09:00 - 12:00 (Morning)",
    status: "pickup_requested",
    submission_type: "donate",
    total_items: 4,
    payout_status: "completed",
    is_demo: true,
    created_at: "2026-11-13T18:00:00Z",
    updated_at: "2026-11-13T18:00:00Z",
    items: [
      {
        id: "item-009",
        category_id: "c-4",
        category_name: "Audio & Peripherals",
        brand: "Mixed Assortment",
        model_name: "Bundle of 12 AC Power Cords & HDMI Cables",
        approximate_age_years: 5,
        condition_description: "Mixed cables from office cleanup.",
        powers_on: false,
        has_charger: false,
        images: [],
      },
      {
        id: "item-010",
        category_id: "c-4",
        category_name: "Audio & Peripherals",
        brand: "Mi / Anker",
        model_name: "Two 10,000mAh Power Banks (Swollen Cells)",
        approximate_age_years: 4,
        condition_description: "Slight pouch bulging. Safely taped contacts.",
        powers_on: false,
        has_charger: false,
        images: [],
      },
    ],
    history: [
      {
        id: "hist-32",
        pickup_id: "pk-demo-006",
        to_status: "pickup_requested",
        actor_name: "Rohan Mehta",
        notes: "Donation requested for battery recycling and copper salvage.",
        created_at: "2026-11-13T18:00:00Z",
      },
    ],
  },
];

// In-memory / dynamic submissions store for browser sessions
const dynamicPickups: PickupWithDetails[] = [];

// Data access helpers
export async function getCategories(): Promise<Category[]> {
  return SEED_CATEGORIES;
}

export async function getStoreProducts(): Promise<RefurbishedProduct[]> {
  return SEED_PRODUCTS;
}

export async function addStoreProduct(product: RefurbishedProduct): Promise<void> {
  const existingIdx = SEED_PRODUCTS.findIndex((p) => p.slug === product.slug || p.id === product.id);
  if (existingIdx >= 0) {
    SEED_PRODUCTS[existingIdx] = product;
  } else {
    SEED_PRODUCTS.unshift(product);
  }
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

// Pickup and Tracking Helpers (Section 5.3 & 5.4)
export async function getAllPickups(): Promise<PickupWithDetails[]> {
  return [...dynamicPickups, ...SEED_PICKUPS];
}

export async function getPickupByReference(
  referenceNo: string,
  verificationPhoneOrEmail?: string
): Promise<PickupWithDetails | null> {
  const normalizedRef = referenceNo.trim().toUpperCase();
  const all = [...dynamicPickups, ...SEED_PICKUPS];
  const found = all.find((p) => p.reference_no.toUpperCase() === normalizedRef);

  if (!found) return null;

  if (verificationPhoneOrEmail) {
    const cleanInput = verificationPhoneOrEmail.trim().replace(/\D/g, "");
    const cleanPhone = found.contact_phone.replace(/\D/g, "");
    if (cleanInput && !cleanPhone.includes(cleanInput) && !cleanInput.includes(cleanPhone)) {
      // If phone doesn't match and input is not an email
      if (!verificationPhoneOrEmail.includes("@")) {
        return null;
      }
    }
  }

  return found;
}

export interface CreateSubmissionInput {
  submission_type: SubmissionType;
  items: Array<{
    category_id: string;
    brand: string;
    model_name: string;
    approximate_age_years?: number;
    condition_description: string;
    powers_on: boolean;
    has_charger: boolean;
    serial_number?: string;
    images?: string[];
  }>;
  address: {
    street_address: string;
    apartment_suite?: string;
    city: string;
    state: string;
    postal_code: string;
    landmark?: string;
    contact_phone: string;
  };
  schedule: {
    scheduled_date: string;
    scheduled_time_slot: string;
  };
  user_id?: string;
  customer_name?: string;
}

export async function createEwasteSubmission(
  input: CreateSubmissionInput
): Promise<PickupWithDetails> {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const reference_no = `RL-PK-${randomSuffix}`;
  const now = new Date().toISOString();

  const categoryMap: Record<string, string> = {
    "c-1": "Laptops & Notebooks",
    "c-2": "Smartphones & Tablets",
    "c-3": "Desktops & Workstations",
    "c-4": "Audio & Peripherals",
  };

  const newPickup: PickupWithDetails = {
    id: `pk-dynamic-${Date.now()}`,
    reference_no,
    submission_id: `sub-dynamic-${Date.now()}`,
    user_id: input.user_id || "demo-user-customer-001",
    customer_name: input.customer_name || "Valued Contributor",
    contact_phone: input.address.contact_phone,
    address: {
      street_address: input.address.street_address,
      apartment_suite: input.address.apartment_suite,
      city: input.address.city,
      state: input.address.state,
      postal_code: input.address.postal_code,
      landmark: input.address.landmark,
    },
    scheduled_date: input.schedule.scheduled_date,
    scheduled_time_slot: input.schedule.scheduled_time_slot,
    status: "pickup_requested",
    submission_type: input.submission_type,
    total_items: input.items.length,
    payout_status: "pending",
    is_demo: true,
    created_at: now,
    updated_at: now,
    items: input.items.map((it, idx) => ({
      id: `item-dyn-${idx}-${Date.now()}`,
      category_id: it.category_id,
      category_name: categoryMap[it.category_id] || "Consumer Electronics",
      brand: it.brand,
      model_name: it.model_name,
      approximate_age_years: it.approximate_age_years,
      condition_description: it.condition_description,
      powers_on: it.powers_on,
      has_charger: it.has_charger,
      serial_number: it.serial_number,
      images: it.images || [],
    })),
    history: [
      {
        id: `hist-dyn-${Date.now()}`,
        pickup_id: `pk-dynamic-${Date.now()}`,
        to_status: "pickup_requested",
        actor_name: input.customer_name || "Valued Contributor",
        notes: `Doorstep collection request submitted for ${input.items.length} device(s) via ${input.submission_type.toUpperCase()} pathway.`,
        created_at: now,
      },
    ],
  };

  dynamicPickups.unshift(newPickup);
  return newPickup;
}

export async function respondToOffer(
  referenceNo: string,
  accept: boolean
): Promise<PickupWithDetails | null> {
  const pickup = await getPickupByReference(referenceNo);
  if (!pickup) return null;

  pickup.is_offer_accepted = accept;
  if (accept) {
    pickup.status = "processing";
    pickup.history.push({
      id: `hist-${Date.now()}`,
      pickup_id: pickup.id,
      from_status: "inspection",
      to_status: "processing",
      actor_name: pickup.customer_name,
      notes: `Offer of ₹${pickup.final_offer?.toLocaleString("en-IN")} accepted by customer. Payout processing initiated.`,
      created_at: new Date().toISOString(),
    });
  } else {
    pickup.status = "completed";
    pickup.history.push({
      id: `hist-${Date.now()}`,
      pickup_id: pickup.id,
      from_status: "inspection",
      to_status: "completed",
      actor_name: pickup.customer_name,
      notes: `Offer declined by customer. Device return dispatch scheduled per customer request.`,
      created_at: new Date().toISOString(),
    });
  }

  return pickup;
}
