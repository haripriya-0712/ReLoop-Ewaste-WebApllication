import {
  RecyclingPartner,
  RecyclingRecord,
  RecyclingStatus,
} from "@/types/database";
import { createdRecyclingRecords } from "@/lib/services/inspections";
import { SEED_RECYCLING_RECORDS } from "@/lib/services/db";

export interface CustodyMilestone {
  stage: string;
  timestamp: string;
  actor: string;
  location: string;
  notes?: string;
}

export interface DetailedRecyclingRecord extends RecyclingRecord {
  partner_name: string;
  facility_type: string;
  hazard_class: "Non-Hazardous" | "Hazardous (Lithium / CRT)" | "Toxic Metal";
  carrier_name: string;
  vehicle_number: string;
  gross_weight_kg: number;
  tare_weight_kg: number;
  received_date?: string;
  custody_chain: CustodyMilestone[];
  certificate_data?: {
    certificate_number: string;
    issued_at: string;
    certifying_officer: string;
    metal_recovery_summary: {
      copper_kg?: number;
      aluminum_kg?: number;
      gold_grams?: number;
      silver_grams?: number;
      steel_kg?: number;
    };
    zero_landfill_statement: string;
  };
}

// Initial Seed Recycling Partners
export const SEED_RECYCLING_PARTNERS: RecyclingPartner[] = [
  {
    id: "r0000000-0000-0000-0000-000000000001",
    name: "EcoSmelt Global Refining & Smelting Works",
    registration_number: "CPCB-REG-2024-BLR-0198",
    facility_type: "Pyrometallurgical & Precious Metals Smelter",
    certifications: ["R2v3 Certified", "e-Stewards", "ISO 14001:2015", "CPCB Authorized"],
    accepted_materials: [
      "High-Grade Shredded PCBs",
      "Gold/Silver Connector Pins",
      "IC Microchip Packages",
      "Copper Busbars & Heatpipes",
    ],
    contact_person: "M. N. Natarajan (Operations Director)",
    phone: "+91 80 2839 4110",
    email: "ops@ecosmelt.co.in",
    city: "Bengaluru",
    state: "Karnataka",
    is_active: true,
    is_demo: true,
    created_at: "2026-01-15T09:00:00Z",
  },
  {
    id: "r0000000-0000-0000-0000-000000000002",
    name: "Attero Lithium Extraction & Hydrometallurgical Lab",
    registration_number: "CPCB-REG-2025-ROO-0422",
    facility_type: "Hydrometallurgical Black Mass Extractor",
    certifications: ["R2v3 Certified", "ISO 45001", "ISO 14001", "CPCB Hazmat Permitted"],
    accepted_materials: [
      "Lithium-Ion Swollen Cells",
      "Lithium Polymer Pouch Packs",
      "Nickel-Metal Hydride Modules",
      "Cobalt Black Mass",
    ],
    contact_person: "Dr. Shweta Narang (Chief Metallurgist)",
    phone: "+91 1332 268 490",
    email: "refinery@attero-extract.org",
    city: "Hubballi",
    state: "Karnataka",
    is_active: true,
    is_demo: true,
    created_at: "2026-02-20T10:30:00Z",
  },
  {
    id: "r0000000-0000-0000-0000-000000000003",
    name: "SafeDismantle Hazardous Waste Processing Ltd",
    registration_number: "CPCB-REG-2024-BOM-0881",
    facility_type: "Certified Heavy Metals & CRT Glass Dismantler",
    certifications: ["CPCB Authorized", "ISO 9001", "OSHA 18001"],
    accepted_materials: [
      "Leaded CRT Glass Funnels",
      "Mercury CCFL Backlight Tubes",
      "Flame-Retardant Chassis Plastics (ABS-FR)",
      "Capacitor Banks",
    ],
    contact_person: "Anil K. Deshmukh",
    phone: "+91 80 2783 1920",
    email: "compliance@safedismantle.com",
    city: "Bengaluru",
    state: "Karnataka",
    is_active: true,
    is_demo: true,
    created_at: "2026-03-01T11:00:00Z",
  },
];

// Initial Detailed Seed Manifest Records
const INITIAL_RECYCLING_RECORDS: DetailedRecyclingRecord[] = [
  {
    id: "rcy-1",
    manifest_number: "RCY-MAN-2026-041",
    partner_id: "r0000000-0000-0000-0000-000000000001",
    partner_name: "EcoSmelt Global Refining & Smelting Works",
    facility_type: "Pyrometallurgical & Precious Metals Smelter",
    material_type: "High-Grade E-Waste Shred (PCBs & Gold Pins)",
    hazard_class: "Non-Hazardous",
    carrier_name: "TransClean Logistics Green Fleet",
    vehicle_number: "KA-51-E-9021",
    weight_kg: 420.5,
    gross_weight_kg: 465.0,
    tare_weight_kg: 44.5,
    total_units: 180,
    status: "certified",
    dispatch_date: "2026-10-15",
    completion_date: "2026-10-24",
    certificate_number: "CPCB-COD-2026-0941",
    is_demo: true,
    custody_chain: [
      {
        stage: "Manifest Generated & Pre-Weighed",
        timestamp: "2026-10-15T09:30:00Z",
        actor: "Rajesh Kumar (Facility Dispatch Lead)",
        location: "ReLoop Central Terminal, Electronic City",
        notes: "Pre-weighed on calibrated Avery weighbridge. Sealed in tamper-evident steel cages.",
      },
      {
        stage: "Loaded & In Transit",
        timestamp: "2026-10-15T11:00:00Z",
        actor: "Vikram Jadhav (Certified Hazmat Driver)",
        location: "NICE Corridor en route to Peenya Smelter",
        notes: "GPS tracking enabled. Consignment manifest signed.",
      },
      {
        stage: "Received & Sample Assayed",
        timestamp: "2026-10-16T14:20:00Z",
        actor: "K. R. Murthy (Receiver Chemist, EcoSmelt)",
        location: "Peenya Industrial Area Weigh Station",
        notes: "Gross weight 465.0 kg matched within 0.2% variance. XRF assay confirms 280 ppm gold.",
      },
      {
        stage: "Smelted & Certified Destruction Completed",
        timestamp: "2026-10-24T17:00:00Z",
        actor: "M. N. Natarajan (Operations Director)",
        location: "EcoSmelt Blast Furnace Facility #2",
        notes: "Smelting cycle completed. 100% slag vitrified for construction aggregate. Zero landfill diversion certified.",
      },
    ],
    certificate_data: {
      certificate_number: "CPCB-COD-2026-0941",
      issued_at: "2026-10-24T18:00:00Z",
      certifying_officer: "M. N. Natarajan, Lead Metallurgist (Reg # MET-8812)",
      metal_recovery_summary: {
        copper_kg: 84.2,
        aluminum_kg: 32.5,
        gold_grams: 118.4,
        silver_grams: 412.0,
        steel_kg: 195.0,
      },
      zero_landfill_statement:
        "This certifies under CPCB Notification 2022 that 420.5 kg of electronic shred has been fully refined. Precious metals recovered into pure bullion bars. Remaining inert silica slag repurposed in certified eco-brick manufacturing. Zero landfill disposal occurred.",
    },
  },
  {
    id: "rcy-2",
    manifest_number: "RCY-MAN-2026-042",
    partner_id: "r0000000-0000-0000-0000-000000000002",
    partner_name: "Attero Lithium Extraction & Hydrometallurgical Lab",
    facility_type: "Hydrometallurgical Black Mass Extractor",
    material_type: "Lithium-Ion Swollen Cells & Depleted Battery Packs",
    hazard_class: "Hazardous (Lithium / CRT)",
    carrier_name: "SafeTrans Chemical Carrier",
    vehicle_number: "KA-04-HA-3312",
    weight_kg: 165.2,
    gross_weight_kg: 198.0,
    tare_weight_kg: 32.8,
    total_units: 95,
    status: "in_transit",
    dispatch_date: "2026-11-08",
    is_demo: true,
    custody_chain: [
      {
        stage: "Hazmat Packing & Thermal Isolation",
        timestamp: "2026-11-08T08:45:00Z",
        actor: "Pooja Hegde (Hazmat Safety Officer)",
        location: "ReLoop Hazardous Waste Quarantine Bay",
        notes: "Cells discharged below 2.0V and sealed inside vermiculite flame-retardant drums.",
      },
      {
        stage: "Dispatched under UN3480 Regulations",
        timestamp: "2026-11-08T10:15:00Z",
        actor: "Sunil Shinde (Certified Dangerous Goods Handler)",
        location: "NH-48 Hubballi Expressway",
        notes: "Vehicle equipped with dry-chemical fire suppression system.",
      },
    ],
  },
  {
    id: "rcy-3",
    manifest_number: "RCY-MAN-2026-043",
    partner_id: "r0000000-0000-0000-0000-000000000003",
    partner_name: "SafeDismantle Hazardous Waste Processing Ltd",
    facility_type: "Certified Heavy Metals & CRT Glass Dismantler",
    material_type: "Crushed CRT Glass & Leaded Funnel Assemblies",
    hazard_class: "Toxic Metal",
    carrier_name: "EcoHaul Industrial Transport",
    vehicle_number: "KA-05-AB-7744",
    weight_kg: 280.0,
    gross_weight_kg: 310.0,
    tare_weight_kg: 30.0,
    total_units: 45,
    status: "received_by_partner",
    dispatch_date: "2026-11-10",
    received_date: "2026-11-11",
    is_demo: true,
    custody_chain: [
      {
        stage: "Manifest Dispatched",
        timestamp: "2026-11-10T09:00:00Z",
        actor: "Rajesh Kumar (Facility Dispatch Lead)",
        location: "ReLoop Central Terminal",
      },
      {
        stage: "Carrier Delivery Completed",
        timestamp: "2026-11-10T14:30:00Z",
        actor: "Ramesh Pawar (Driver)",
        location: "Bommasandra Heavy Waste Station",
      },
      {
        stage: "Received & Quarantined for Acid Leaching",
        timestamp: "2026-11-11T10:00:00Z",
        actor: "Anil K. Deshmukh (Plant Supervisor)",
        location: "Bommasandra Acid Neutralization Bay",
        notes: "Lead content measured at 21.4%. Slag safely isolated in vitrified ceramic tanks.",
      },
    ],
  },
  {
    id: "rcy-4",
    manifest_number: "RCY-MAN-2026-044",
    partner_id: "r0000000-0000-0000-0000-000000000001",
    partner_name: "EcoSmelt Global Refining & Smelting Works",
    facility_type: "Pyrometallurgical & Precious Metals Smelter",
    material_type: "Pure Electrolytic Copper Yokes & Deflection Coils",
    hazard_class: "Non-Hazardous",
    carrier_name: "TransClean Logistics Green Fleet",
    vehicle_number: "KA-51-E-9025",
    weight_kg: 195.0,
    gross_weight_kg: 215.0,
    tare_weight_kg: 20.0,
    total_units: 68,
    status: "certified",
    dispatch_date: "2026-11-01",
    completion_date: "2026-11-09",
    certificate_number: "CPCB-COD-2026-0944",
    is_demo: true,
    custody_chain: [
      {
        stage: "Pre-Weighed & Bagged",
        timestamp: "2026-11-01T08:30:00Z",
        actor: "Rajesh Kumar",
        location: "ReLoop Central Terminal",
      },
      {
        stage: "Smelting & Ingot Casting Completed",
        timestamp: "2026-11-09T16:00:00Z",
        actor: "M. N. Natarajan",
        location: "EcoSmelt Secondary Furnace #1",
        notes: "186.2 kg 99.8% grade copper billets cast. Zero landfill diversion certified.",
      },
    ],
    certificate_data: {
      certificate_number: "CPCB-COD-2026-0944",
      issued_at: "2026-11-09T17:00:00Z",
      certifying_officer: "M. N. Natarajan, Lead Metallurgist",
      metal_recovery_summary: {
        copper_kg: 186.2,
        aluminum_kg: 4.8,
        steel_kg: 2.1,
      },
      zero_landfill_statement:
        "100% of delivered copper deflection coils were melted into certified electrical-grade copper billets. Slag repurposed for abrasive blasting.",
    },
  },
  {
    id: "rcy-5",
    manifest_number: "RCY-MAN-2026-045",
    partner_id: "r0000000-0000-0000-0000-000000000001",
    partner_name: "EcoSmelt Global Refining & Smelting Works",
    facility_type: "Pyrometallurgical & Precious Metals Smelter",
    material_type: "Decommissioned 4G Telecom Base Station PCBs",
    hazard_class: "Non-Hazardous",
    carrier_name: "TransClean Logistics Green Fleet",
    vehicle_number: "KA-51-E-9021",
    weight_kg: 340.0,
    gross_weight_kg: 375.0,
    tare_weight_kg: 35.0,
    total_units: 92,
    status: "in_transit",
    dispatch_date: "2026-11-13",
    is_demo: true,
    custody_chain: [
      {
        stage: "Pre-Weighed & Sealed in Steel Cargo Bin",
        timestamp: "2026-11-13T09:00:00Z",
        actor: "Rajesh Kumar (Facility Dispatch Lead)",
        location: "ReLoop Central Terminal",
      },
      {
        stage: "Dispatched to Peenya Smelting Plant",
        timestamp: "2026-11-13T10:30:00Z",
        actor: "Vikram Jadhav (Certified Driver)",
        location: "En route via Outer Ring Road",
        notes: "Heavy gold pin yield expected (>320 ppm).",
      },
    ],
  },
];

const RECYCLING_STORAGE_KEY = "reloop_recycling_records";
const PARTNERS_STORAGE_KEY = "reloop_recycling_partners";

export function getStoredRecyclingRecords(): DetailedRecyclingRecord[] {
  if (typeof window === "undefined") return INITIAL_RECYCLING_RECORDS;
  try {
    const raw = localStorage.getItem(RECYCLING_STORAGE_KEY);
    return raw ? JSON.parse(raw) : INITIAL_RECYCLING_RECORDS;
  } catch {
    return INITIAL_RECYCLING_RECORDS;
  }
}

export function saveStoredRecyclingRecords(records: DetailedRecyclingRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(RECYCLING_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event("reloop_recycling_updated"));
  } catch (err) {
    console.error("Failed to save recycling records", err);
  }
}

export function getStoredRecyclingPartners(): RecyclingPartner[] {
  if (typeof window === "undefined") return SEED_RECYCLING_PARTNERS;
  try {
    const raw = localStorage.getItem(PARTNERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : SEED_RECYCLING_PARTNERS;
  } catch {
    return SEED_RECYCLING_PARTNERS;
  }
}

export function saveStoredRecyclingPartners(partners: RecyclingPartner[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PARTNERS_STORAGE_KEY, JSON.stringify(partners));
    window.dispatchEvent(new Event("reloop_recycling_updated"));
  } catch (err) {
    console.error("Failed to save recycling partners", err);
  }
}

export async function getRecyclingRecords(): Promise<DetailedRecyclingRecord[]> {
  return getStoredRecyclingRecords();
}

export async function getRecyclingPartners(): Promise<RecyclingPartner[]> {
  return getStoredRecyclingPartners();
}

export async function getRecyclingRecordById(id: string): Promise<DetailedRecyclingRecord | null> {
  const records = getStoredRecyclingRecords();
  return records.find((r) => r.id === id) || null;
}

export interface CreateRecyclingManifestInput {
  partnerId: string;
  materialType: string;
  hazardClass: "Non-Hazardous" | "Hazardous (Lithium / CRT)" | "Toxic Metal";
  weightKg: number;
  totalUnits: number;
  carrierName: string;
  vehicleNumber: string;
  notes?: string;
}

export async function createRecyclingManifest(
  input: CreateRecyclingManifestInput
): Promise<DetailedRecyclingRecord> {
  const records = getStoredRecyclingRecords();
  const partners = getStoredRecyclingPartners();
  const partner = partners.find((p) => p.id === input.partnerId) || partners[0];

  const randomNum = Math.floor(100 + Math.random() * 900);
  const manifest_number = `RCY-MAN-2026-${randomNum}`;
  const now = new Date().toISOString();

  const tare = Math.round(input.weightKg * 0.1 * 10) / 10;
  const gross = Math.round((input.weightKg + tare) * 10) / 10;

  const newRecord: DetailedRecyclingRecord = {
    id: `rcy-${Date.now()}`,
    manifest_number,
    partner_id: partner.id,
    partner_name: partner.name,
    facility_type: partner.facility_type,
    material_type: input.materialType,
    hazard_class: input.hazardClass,
    weight_kg: input.weightKg,
    gross_weight_kg: gross,
    tare_weight_kg: tare,
    total_units: input.totalUnits,
    carrier_name: input.carrierName,
    vehicle_number: input.vehicleNumber,
    status: "pending_dispatch",
    dispatch_date: now.split("T")[0],
    is_demo: true,
    custody_chain: [
      {
        stage: "Manifest Created & Weight Logged",
        timestamp: now,
        actor: "Platform Compliance Administrator",
        location: "Central Facility Quarantine Terminal",
        notes: input.notes || "Aggregated from diagnostic bench non-repairable units.",
      },
    ],
  };

  records.unshift(newRecord);
  saveStoredRecyclingRecords(records);
  return newRecord;
}

export async function updateManifestStatus(
  recordId: string,
  nextStatus: RecyclingStatus,
  notes?: string,
  actorName: string = "Compliance Administrator"
): Promise<DetailedRecyclingRecord | null> {
  const records = getStoredRecyclingRecords();
  const r = records.find((it) => it.id === recordId);
  if (!r) return null;

  r.status = nextStatus;
  const now = new Date().toISOString();

  let stageLabel = `Status Updated to ${nextStatus.toUpperCase()}`;
  if (nextStatus === "in_transit") {
    stageLabel = "Dispatched with Electronic Waybill";
  } else if (nextStatus === "received_by_partner") {
    stageLabel = "Received at Downstream Partner Facility";
    r.received_date = now.split("T")[0];
  } else if (nextStatus === "processed") {
    stageLabel = "Hydrometallurgical Refining / Smelting Completed";
  } else if (nextStatus === "certified") {
    stageLabel = "Destruction & Zero-Landfill Certificate Issued";
    r.completion_date = now.split("T")[0];
    if (!r.certificate_number) {
      r.certificate_number = `CPCB-COD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    }
  }

  r.custody_chain.push({
    stage: stageLabel,
    timestamp: now,
    actor: actorName,
    location: `${r.partner_name} Terminal`,
    notes: notes || "Regulatory milestone recorded.",
  });

  saveStoredRecyclingRecords(records);
  return r;
}

export async function issueDestructionCertificate(
  recordId: string,
  certData: {
    officerName: string;
    copperKg?: number;
    goldGrams?: number;
    silverGrams?: number;
    aluminumKg?: number;
  }
): Promise<DetailedRecyclingRecord | null> {
  const records = getStoredRecyclingRecords();
  const r = records.find((it) => it.id === recordId);
  if (!r) return null;

  const now = new Date().toISOString();
  const certNumber = r.certificate_number || `CPCB-COD-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  r.status = "certified";
  r.completion_date = now.split("T")[0];
  r.certificate_number = certNumber;

  r.certificate_data = {
    certificate_number: certNumber,
    issued_at: now,
    certifying_officer: certData.officerName || "M. N. Natarajan, Lead Metallurgist (Reg # MET-8812)",
    metal_recovery_summary: {
      copper_kg: certData.copperKg || Math.round(r.weight_kg * 0.2 * 10) / 10,
      aluminum_kg: certData.aluminumKg || Math.round(r.weight_kg * 0.1 * 10) / 10,
      gold_grams: certData.goldGrams || Math.round(r.weight_kg * 0.28 * 10) / 10,
      silver_grams: certData.silverGrams || Math.round(r.weight_kg * 0.95 * 10) / 10,
      steel_kg: Math.round(r.weight_kg * 0.45 * 10) / 10,
    },
    zero_landfill_statement: `This certifies under CPCB Notification 2022 that ${r.weight_kg} kg of ${r.material_type} has been pyrometallurgically/hydrometallurgically refined. Precious metals recovered into pure commodity bars. Slag vitrified into non-leachable aggregate. Zero landfill disposal occurred.`,
  };

  r.custody_chain.push({
    stage: "Official Certificate of Destruction Issued",
    timestamp: now,
    actor: certData.officerName || "CPCB Authorized Metallurgist",
    location: r.partner_name,
    notes: `Certificate ${certNumber} logged in national compliance ledger.`,
  });

  saveStoredRecyclingRecords(records);
  return r;
}

export async function enrollRecyclingPartner(partner: Partial<RecyclingPartner>): Promise<RecyclingPartner> {
  const partners = getStoredRecyclingPartners();
  const newPartner: RecyclingPartner = {
    id: `r-${Date.now()}`,
    name: partner.name || "Karnataka Industrial E-Waste Smelter",
    registration_number: partner.registration_number || `CPCB-REG-2026-BLR-${Math.floor(100 + Math.random() * 900)}`,
    facility_type: partner.facility_type || "Pyrometallurgical Smelter",
    certifications: partner.certifications || ["R2v3 Certified", "ISO 14001:2015", "CPCB Authorized"],
    accepted_materials: partner.accepted_materials || ["High-Grade PCBs", "Lithium Battery Cells"],
    contact_person: partner.contact_person || "Facility Compliance Manager",
    phone: partner.phone || "+91 80 2839 0000",
    email: partner.email || "compliance@partner-smelter.in",
    city: partner.city || "Bengaluru",
    state: partner.state || "Karnataka",
    is_active: true,
    is_demo: true,
    created_at: new Date().toISOString(),
  };

  partners.push(newPartner);
  saveStoredRecyclingPartners(partners);
  return newPartner;
}

export async function getDiagnosticRecyclingItems(): Promise<RecyclingRecord[]> {
  return createdRecyclingRecords;
}
