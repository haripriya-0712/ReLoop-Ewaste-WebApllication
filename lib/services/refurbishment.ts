import {
  RefurbStatus,
  ConditionGrade,
  RefurbishedProduct,
} from "@/types/database";
import { addStoreProduct, SEED_PRODUCTS } from "./db";

export interface TechnicianInfo {
  id: string;
  name: string;
  specialization: string;
  certifications: string[];
  active_jobs_count: number;
  completed_jobs_count: number;
}

export interface ReplacementPartItem {
  id: string;
  part_name: string;
  cost: number;
  supplier: string;
}

export interface RefurbishmentJobDetail {
  id: string;
  inspection_id: string;
  device_title: string;
  brand: string;
  model: string;
  category_name: string;
  technician_id?: string;
  technician_name?: string;
  status: RefurbStatus;
  repair_requirements: string;
  replacement_parts: ReplacementPartItem[];
  total_parts_cost: number;
  labor_cost: number;
  before_images: string[];
  after_images: string[];
  quality_checklist: Record<string, boolean>;
  qc_approved_by?: string;
  qc_approved_at?: string;
  qc_notes?: string;
  condition_grade?: ConditionGrade;
  is_published: boolean;
  published_product_slug?: string;
  created_at: string;
  updated_at: string;
}

export interface PublishToStorePayload {
  jobId: string;
  title: string;
  slug: string;
  brand: string;
  model: string;
  condition_grade: ConditionGrade;
  specs: Record<string, string>;
  refurbishment_history: string;
  original_price: number;
  selling_price: number;
  warranty_months: number;
  inventory_count: number;
  images: string[];
}

export const SEED_TECHNICIANS: TechnicianInfo[] = [
  {
    id: "tech-01",
    name: "Imran Siddiqui",
    specialization: "Micro-soldering, Logic Boards & Laptop Thermal Assemblies",
    certifications: ["IPC-A-610 Certified", "Apple Certified Mac Technician (ACMT)"],
    active_jobs_count: 2,
    completed_jobs_count: 94,
  },
  {
    id: "tech-02",
    name: "Anjali Verma",
    specialization: "Mobile Digitizers, Tablet Batteries & Ultrasonic Audio Cleaning",
    certifications: ["CompTIA A+", "WISE Level 2 Certified Technician"],
    active_jobs_count: 1,
    completed_jobs_count: 78,
  },
  {
    id: "tech-03",
    name: "Kavita Sen",
    specialization: "Diagnostic Bench Stress, Memory Load Testing & QA Protocol",
    certifications: ["ASQ Certified Quality Inspector", "IPC-7711/7721 Rework"],
    active_jobs_count: 1,
    completed_jobs_count: 120,
  },
];

let refurbJobs: RefurbishmentJobDetail[] = [
  {
    id: "rf-job-101",
    inspection_id: "insp-001",
    device_title: "Apple MacBook Air M1 (2020) 8GB / 256GB SSD",
    brand: "Apple",
    model: "MacBook Air M1",
    category_name: "Laptops & Notebooks",
    technician_id: "tech-01",
    technician_name: "Imran Siddiqui",
    status: "approved",
    repair_requirements:
      "Deep ultrasonic fan cleaning, replacement of bottom case rubber feet, Arctic MX-4 thermal paste re-bedding, and full factory restore to macOS Sonoma.",
    replacement_parts: [
      {
        id: "pt-1",
        part_name: "OEM Chassis Rubber Dampening Feet Set",
        cost: 450,
        supplier: "Foxconn Authorized Spares",
      },
      {
        id: "pt-2",
        part_name: "Arctic MX-4 Micro-Carbon Thermal Compound",
        cost: 650,
        supplier: "Thermal Solutions India",
      },
    ],
    total_parts_cost: 1100,
    labor_cost: 850,
    before_images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
    ],
    after_images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
    ],
    quality_checklist: {
      "Retina Display Uniformity & Zero Dead Pixels": true,
      "Magic Keyboard 100% Key-Switch Actuation": true,
      "Battery Charge Cycling & 88% Capacity Retention": true,
      "M1 Silicon Continuous Thermal Stress Test (12 Hrs)": true,
      "Thunderbolt / USB-C Power Delivery 3.0 Verification": true,
      "NIST 800-88 Cryptographic Storage Drive Purge": true,
    },
    qc_approved_by: "Dr. Vikram Seth (Platform Administrator)",
    qc_approved_at: "2026-11-08T15:30:00Z",
    qc_notes: "Exemplary thermal profile. Certified Grade A condition. Ready for retail store catalog.",
    condition_grade: "A",
    is_published: false,
    created_at: "2026-11-07T12:00:00Z",
    updated_at: "2026-11-08T15:30:00Z",
  },
  {
    id: "rf-job-102",
    inspection_id: "insp-003",
    device_title: "Dell XPS 15 9570 (Core i7 8th Gen / 16GB / 512GB / 4K UHD)",
    brand: "Dell",
    model: "XPS 15 9570",
    category_name: "Laptops & Notebooks",
    technician_id: "tech-01",
    technician_name: "Imran Siddiqui",
    status: "in_repair",
    repair_requirements:
      "Dual cooling fan replacement (bearing buzz identified on test bench), copper heatsink ultrasonic de-dusting, and battery diagnostic stress test.",
    replacement_parts: [
      {
        id: "pt-3",
        part_name: "Sunon MagLev OEM Left & Right Cooling Fan Pair",
        cost: 1450,
        supplier: "Dell Parts Direct",
      },
    ],
    total_parts_cost: 1450,
    labor_cost: 950,
    before_images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80",
    ],
    after_images: [],
    quality_checklist: {
      "4K Touch Display Calibration": true,
      "Cooling Fan dB Acoustic Tolerance (<35dB idle)": false,
      "Battery Charge Cycling": true,
      "GPU Stress Test (FurMark 1080p)": false,
    },
    condition_grade: "B",
    is_published: false,
    created_at: "2026-11-12T15:00:00Z",
    updated_at: "2026-11-12T16:45:00Z",
  },
  {
    id: "rf-job-103",
    inspection_id: "insp-004",
    device_title: "Apple iPad 8th Gen (10.2\" Retina / 32GB Wi-Fi / Space Grey)",
    brand: "Apple",
    model: "iPad 8th Gen",
    category_name: "Smartphones & Tablets",
    technician_id: "tech-02",
    technician_name: "Anjali Verma",
    status: "qc_pending",
    repair_requirements:
      "Ultrasonic speaker grill clearing, factory Lightning port pin realignment, digitizer micro-abrasion polishing, and battery calibration.",
    replacement_parts: [],
    total_parts_cost: 0,
    labor_cost: 650,
    before_images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80",
    ],
    after_images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80",
    ],
    quality_checklist: {
      "Retina Display Touch Grid (Zero Dead Zones)": true,
      "Lightning Port Current Draw (2.4A Stable)": true,
      "Battery Health >90% (Diagnostic Score 94%)": true,
      "Stereo Audio Harmonic Distortion Test": true,
      "NIST 800-88 Firmware Factory Reset": true,
    },
    condition_grade: "A",
    is_published: false,
    created_at: "2026-11-11T10:00:00Z",
    updated_at: "2026-11-13T09:30:00Z",
  },
  {
    id: "rf-job-104",
    inspection_id: "insp-005",
    device_title: "Google Pixel 6 Pro (128GB / Stormy Black)",
    brand: "Google",
    model: "Pixel 6 Pro",
    category_name: "Smartphones & Tablets",
    technician_id: "tech-02",
    technician_name: "Anjali Verma",
    status: "in_repair",
    repair_requirements:
      "Precision antenna ground pad micro-soldering, camera visor scratch polish, loudspeaker lint vacuum, and battery drain calibration.",
    replacement_parts: [
      {
        id: "pt-4",
        part_name: "OEM Camera Visor Glass Bezel",
        cost: 750,
        supplier: "Global Mobile Spares",
      },
    ],
    total_parts_cost: 750,
    labor_cost: 600,
    before_images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80",
    ],
    after_images: [],
    quality_checklist: {
      "OLED 120Hz Smooth Touch Actuation": true,
      "5G Sub-6 Antenna Reception Quality": true,
      "Optical In-Display Fingerprint Sensor": true,
      "Battery Capacity Verification (>90%)": true,
      "NIST 800-88 Purge Factory Restore": true,
    },
    condition_grade: "B",
    is_published: false,
    created_at: "2026-11-12T14:00:00Z",
    updated_at: "2026-11-13T11:00:00Z",
  },
  {
    id: "rf-job-105",
    inspection_id: "insp-006",
    device_title: "Lenovo ThinkCentre M720q Tiny (Core i5 / 16GB / 256GB SSD)",
    brand: "Lenovo",
    model: "ThinkCentre M720q",
    category_name: "Desktops & Workstations",
    technician_id: "tech-03",
    technician_name: "Kavita Sen",
    status: "approved",
    repair_requirements:
      "CMOS battery replacement, heatsink de-dusting, fresh Noctua NT-H1 thermal paste application, and 12-hour continuous Prime95 load test.",
    replacement_parts: [
      {
        id: "pt-5",
        part_name: "CR2032 Lithium Coin Battery Pair",
        cost: 120,
        supplier: "Electronics Hub Bengaluru",
      },
      {
        id: "pt-6",
        part_name: "Noctua NT-H1 Thermal Paste",
        cost: 450,
        supplier: "PrimeABGB",
      },
    ],
    total_parts_cost: 570,
    labor_cost: 750,
    before_images: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80",
    ],
    after_images: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80",
    ],
    quality_checklist: {
      "Dual DisplayPort Video Output": true,
      "Gigabit Ethernet 1000Mbps Loopback": true,
      "MemTest86 4-Pass Zero Errors": true,
      "Acoustic Noise <30dB Under Load": true,
      "NIST 800-88 NVMe Secure Erase": true,
    },
    qc_approved_by: "Dr. Vikram Seth (Platform Administrator)",
    qc_approved_at: "2026-11-13T16:00:00Z",
    qc_notes: "Compact unit runs exceptionally cool (62C under 100% CPU load). Grade A certified.",
    condition_grade: "A",
    is_published: false,
    created_at: "2026-11-12T10:00:00Z",
    updated_at: "2026-11-13T16:00:00Z",
  },
];

export async function getRefurbishmentJobs(): Promise<RefurbishmentJobDetail[]> {
  return [...refurbJobs];
}

export async function getTechnicians(): Promise<TechnicianInfo[]> {
  return [...SEED_TECHNICIANS];
}

export async function getRefurbMetrics() {
  const total = refurbJobs.length;
  const inRepair = refurbJobs.filter((j) => j.status === "in_repair" || j.status === "testing").length;
  const qcPending = refurbJobs.filter((j) => j.status === "qc_pending").length;
  const approved = refurbJobs.filter((j) => j.status === "approved" && !j.is_published).length;
  const published = refurbJobs.filter((j) => j.is_published).length;

  return {
    total,
    inRepair,
    qcPending,
    approved,
    published,
  };
}

export async function assignTechnician(
  jobId: string,
  technicianId: string,
  technicianName: string
): Promise<RefurbishmentJobDetail | null> {
  const job = refurbJobs.find((j) => j.id === jobId);
  if (!job) return null;

  job.technician_id = technicianId;
  job.technician_name = technicianName;
  if (job.status === "queued") {
    job.status = "in_repair";
  }
  job.updated_at = new Date().toISOString();
  return job;
}

export async function updateRepairAndParts(
  jobId: string,
  requirements: string,
  parts: Array<{ part_name: string; cost: number; supplier: string }>,
  laborCost: number,
  status: RefurbStatus
): Promise<RefurbishmentJobDetail | null> {
  const job = refurbJobs.find((j) => j.id === jobId);
  if (!job) return null;

  job.repair_requirements = requirements;
  job.replacement_parts = parts.map((p, idx) => ({
    id: `pt-${Date.now()}-${idx}`,
    part_name: p.part_name,
    cost: p.cost,
    supplier: p.supplier || "OEM Spares Hub",
  }));
  job.total_parts_cost = parts.reduce((acc, p) => acc + p.cost, 0);
  job.labor_cost = laborCost;
  job.status = status;
  job.updated_at = new Date().toISOString();
  return job;
}

export async function submitForQualityApproval(
  jobId: string,
  checklist: Record<string, boolean>,
  afterImages: string[]
): Promise<RefurbishmentJobDetail | null> {
  const job = refurbJobs.find((j) => j.id === jobId);
  if (!job) return null;

  job.quality_checklist = checklist;
  job.after_images = afterImages;
  job.status = "qc_pending";
  job.updated_at = new Date().toISOString();
  return job;
}

export async function adminApproveJob(
  jobId: string,
  approved: boolean,
  notes: string,
  grade: ConditionGrade,
  adminName: string = "Dr. Vikram Seth (Platform Administrator)"
): Promise<RefurbishmentJobDetail | null> {
  const job = refurbJobs.find((j) => j.id === jobId);
  if (!job) return null;

  job.status = approved ? "approved" : "rejected";
  job.qc_approved_by = adminName;
  job.qc_approved_at = new Date().toISOString();
  job.qc_notes = notes;
  job.condition_grade = grade;
  job.updated_at = new Date().toISOString();
  return job;
}

export async function publishJobToStore(
  payload: PublishToStorePayload
): Promise<RefurbishedProduct> {
  const job = refurbJobs.find((j) => j.id === payload.jobId);
  const now = new Date().toISOString();

  const newProduct: RefurbishedProduct = {
    id: `prod-${Date.now()}`,
    refurb_job_id: payload.jobId,
    title: payload.title,
    slug: payload.slug,
    brand: payload.brand,
    model: payload.model,
    condition_grade: payload.condition_grade,
    specs: payload.specs,
    refurbishment_history: payload.refurbishment_history,
    original_price: payload.original_price,
    selling_price: payload.selling_price,
    warranty_months: payload.warranty_months,
    inventory_count: payload.inventory_count,
    is_published: true,
    is_demo: true,
    images: payload.images,
  };

  await addStoreProduct(newProduct);

  if (job) {
    job.is_published = true;
    job.published_product_slug = payload.slug;
    job.updated_at = now;
  }

  return newProduct;
}

