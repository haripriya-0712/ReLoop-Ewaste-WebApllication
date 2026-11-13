import {
  PickupStatus,
  UserRole,
  VendorVerificationStatus,
  Profile,
  VendorProfile,
} from "@/types/database";
import { getAllPickups, PickupWithDetails } from "./db";

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  zone: string;
  vehicle_type: string;
  vehicle_no: string;
  active_pickups_count: number;
  completed_pickups_count: number;
  is_active: boolean;
  is_demo: boolean;
}

export interface VendorApplication {
  id: string;
  user_id: string;
  business_name: string;
  contact_person: string;
  email: string;
  phone: string;
  registration_no: string;
  business_type: string;
  address: string;
  city: string;
  state: string;
  verification_status: VendorVerificationStatus;
  verification_notes?: string;
  verified_by?: string;
  verified_at?: string;
  applied_at: string;
  is_demo: boolean;
}

export interface PlatformUser {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: UserRole;
  is_active: boolean;
  is_demo: boolean;
  created_at: string;
  last_active_at?: string;
}

export interface AuditLogItem {
  id: string;
  action: string;
  table_name: string;
  record_id: string;
  actor_name: string;
  details: string;
  timestamp: string;
  hash?: string;
  prev_hash?: string;
}

// Seed Staff
const seedStaff: StaffMember[] = [
  {
    id: "staff-01",
    name: "Rajesh Kumar",
    email: "rajesh.logistics@reloop.org",
    phone: "+91 98451 23456",
    zone: "Bengaluru East (Indiranagar / Koramangala)",
    vehicle_type: "Electric Cargo Van (Tata Ace EV)",
    vehicle_no: "KA-01-EV-4421",
    active_pickups_count: 2,
    completed_pickups_count: 48,
    is_active: true,
    is_demo: true,
  },
  {
    id: "staff-02",
    name: "Amit Patel",
    email: "amit.logistics@reloop.org",
    phone: "+91 98452 78901",
    zone: "Bengaluru South (Jayanagar / JP Nagar / HSR)",
    vehicle_type: "Heavy Transport Van (Mahindra Bolero Maxi)",
    vehicle_no: "KA-05-AB-7821",
    active_pickups_count: 1,
    completed_pickups_count: 36,
    is_active: true,
    is_demo: true,
  },
  {
    id: "staff-03",
    name: "Suman Rao",
    email: "suman.hub@reloop.org",
    phone: "+91 98453 56789",
    zone: "Central Sorting & Diagnostic Hub (Peenya)",
    vehicle_type: "Facility Intake Station",
    vehicle_no: "HUB-BAY-03",
    active_pickups_count: 0,
    completed_pickups_count: 82,
    is_active: true,
    is_demo: true,
  },
  {
    id: "staff-04",
    name: "Kavita Nair",
    email: "kavita.logistics@reloop.org",
    phone: "+91 98454 89012",
    zone: "Bengaluru North (Hebbal / Yelahanka / Manyata Tech Park)",
    vehicle_type: "Electric Cargo Van (Tata Ace EV)",
    vehicle_no: "KA-04-EV-9182",
    active_pickups_count: 2,
    completed_pickups_count: 54,
    is_active: true,
    is_demo: true,
  },
  {
    id: "staff-05",
    name: "Mohammed Zaid",
    email: "zaid.logistics@reloop.org",
    phone: "+91 98455 34129",
    zone: "Bengaluru East (Whitefield / Mahadevapura / Electronic City)",
    vehicle_type: "Heavy Transport Van (Ashok Leyland Dost EV)",
    vehicle_no: "KA-51-EV-3104",
    active_pickups_count: 3,
    completed_pickups_count: 67,
    is_active: true,
    is_demo: true,
  },
];

// Seed Vendors
const seedVendors: VendorApplication[] = [
  {
    id: "vnd-app-101",
    user_id: "demo-user-vendor-001",
    business_name: "Apex Spares & Motherboard Repair",
    contact_person: "Ramesh Sharma",
    email: "unverified@reloop.org",
    phone: "+91 98112 34567",
    registration_no: "29AABCA1234D1Z8",
    business_type: "Electronics Repair & Spares Depot",
    address: "74, S.P. Road Electronics Market, 1st Cross",
    city: "Bengaluru",
    state: "Karnataka",
    verification_status: "pending",
    applied_at: "2026-11-10T14:30:00Z",
    is_demo: true,
  },
  {
    id: "vnd-app-102",
    user_id: "usr-vnd-002",
    business_name: "GreenByte Component Harvesting Ltd",
    contact_person: "Mohan Lal Gupta",
    email: "mohan@greenbyte.in",
    phone: "+91 98223 45678",
    registration_no: "29XYZPK9876R1Z4",
    business_type: "B2B Component Reseller",
    address: "12 Industrial Suburb, Belagavi Road",
    city: "Mysuru",
    state: "Karnataka",
    verification_status: "pending",
    applied_at: "2026-11-11T10:00:00Z",
    is_demo: true,
  },
  {
    id: "vnd-app-103",
    user_id: "demo-user-vendor-002",
    business_name: "Silicon Cycle Wholesale Solutions",
    contact_person: "Vikram Malhotra",
    email: "vendor@reloop.org",
    phone: "+91 98334 56789",
    registration_no: "29AACCS9812K1Z9",
    business_type: "Certified Wholesale Dismantler",
    address: "Plot 88, Tarihal Industrial Estate",
    city: "Hubballi",
    state: "Karnataka",
    verification_status: "verified",
    verified_by: "Dr. Vikram Seth (Platform Administrator)",
    verified_at: "2026-11-08T16:00:00Z",
    verification_notes: "GST registration, trade license, and physical warehouse premises verified.",
    applied_at: "2026-11-05T09:15:00Z",
    is_demo: true,
  },
  {
    id: "vnd-app-104",
    user_id: "demo-user-vendor-003",
    business_name: "CircuitLoop Reclaimers & Refiners",
    contact_person: "Arjun Srinivasan",
    email: "arjun@circuitloop.tech",
    phone: "+91 98441 55670",
    registration_no: "29AAACC8712P1Z5",
    business_type: "WEEE Dismantler & PCB Reclaim Depot",
    address: "Plot 14/B, Bommasandra Industrial Area 2nd Phase",
    city: "Bengaluru",
    state: "Karnataka",
    verification_status: "verified",
    verified_by: "Dr. Vikram Seth (Platform Administrator)",
    verified_at: "2026-11-09T11:20:00Z",
    verification_notes: "KSPCB Authorized E-Waste Dismantler registration verified. Valid through Oct 2028.",
    applied_at: "2026-11-07T09:00:00Z",
    is_demo: true,
  },
  {
    id: "vnd-app-105",
    user_id: "usr-vnd-004",
    business_name: "Deccan Lithium & Battery Lifecycle LLP",
    contact_person: "Fathima Noor",
    email: "contact@deccanlithium.in",
    phone: "+91 98552 66781",
    registration_no: "29BBDDP4321Q1Z2",
    business_type: "Hazardous Material & Li-Ion Recycler",
    address: "33, Peenya Industrial Area 4th Phase",
    city: "Bengaluru",
    state: "Karnataka",
    verification_status: "pending",
    applied_at: "2026-11-12T14:45:00Z",
    is_demo: true,
  },
];

// Seed Users
const seedUsers: PlatformUser[] = [
  {
    id: "demo-user-admin-001",
    full_name: "Dr. Vikram Seth",
    email: "admin@reloop.org",
    phone: "+91 98000 11111",
    role: "admin",
    is_active: true,
    is_demo: true,
    created_at: "2026-10-01T08:00:00Z",
    last_active_at: "Just now",
  },
  {
    id: "demo-user-customer-001",
    full_name: "Aarav Sharma",
    email: "customer@reloop.org",
    phone: "+91 98765 43210",
    role: "customer",
    is_active: true,
    is_demo: true,
    created_at: "2026-11-01T12:00:00Z",
    last_active_at: "10 mins ago",
  },
  {
    id: "demo-user-staff-001",
    full_name: "Rajesh Kumar",
    email: "staff@reloop.org",
    phone: "+91 98451 23456",
    role: "collection_staff",
    is_active: true,
    is_demo: true,
    created_at: "2026-10-15T09:30:00Z",
    last_active_at: "5 mins ago",
  },
  {
    id: "demo-user-vendor-002",
    full_name: "Vikram Malhotra",
    email: "vendor@reloop.org",
    phone: "+91 98334 56789",
    role: "vendor",
    is_active: true,
    is_demo: true,
    created_at: "2026-11-05T09:15:00Z",
    last_active_at: "1 hour ago",
  },
  {
    id: "usr-cust-002",
    full_name: "Pooja Hegde",
    email: "pooja.hegde@gmail.com",
    phone: "+91 98888 77777",
    role: "customer",
    is_active: true,
    is_demo: true,
    created_at: "2026-11-08T15:20:00Z",
    last_active_at: "Yesterday",
  },
  {
    id: "demo-user-staff-002",
    full_name: "Kavita Nair",
    email: "kavita.logistics@reloop.org",
    phone: "+91 98454 89012",
    role: "collection_staff",
    is_active: true,
    is_demo: true,
    created_at: "2026-10-18T10:00:00Z",
    last_active_at: "15 mins ago",
  },
  {
    id: "demo-user-vendor-003",
    full_name: "Arjun Srinivasan",
    email: "arjun@circuitloop.tech",
    phone: "+91 98441 55670",
    role: "vendor",
    is_active: true,
    is_demo: true,
    created_at: "2026-11-07T09:00:00Z",
    last_active_at: "35 mins ago",
  },
  {
    id: "usr-cust-003",
    full_name: "Rohan Mehta",
    email: "rohan.mehta@outlook.com",
    phone: "+91 98777 66554",
    role: "customer",
    is_active: true,
    is_demo: true,
    created_at: "2026-11-10T11:20:00Z",
    last_active_at: "2 hours ago",
  },
  {
    id: "usr-cust-004",
    full_name: "Dr. Radhika Iyer",
    email: "r.iyer@iisc.ac.in",
    phone: "+91 98111 22334",
    role: "customer",
    is_active: true,
    is_demo: true,
    created_at: "2026-11-12T16:00:00Z",
    last_active_at: "45 mins ago",
  },
];

// Seed Audit Logs with Cryptographic Hashes
const seedAuditLogs: AuditLogItem[] = [
  {
    id: "log-1",
    action: "VENDOR_VERIFIED",
    table_name: "vendor_profiles",
    record_id: "vnd-app-103",
    actor_name: "Dr. Vikram Seth",
    details: "Approved Silicon Cycle Wholesale Solutions for bulk lots bidding.",
    timestamp: "2026-11-08T16:00:00Z",
    prev_hash: "0000000000000000000000000000000000000000000000000000000000000000",
    hash: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
  },
  {
    id: "log-2",
    action: "PICKUP_ASSIGNED",
    table_name: "pickup_requests",
    record_id: "RL-PK-88102",
    actor_name: "Priya Nair",
    details: "Assigned Indiranagar doorstep route to field staff Rajesh Kumar.",
    timestamp: "2026-11-04T14:20:00Z",
    prev_hash: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
    hash: "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca7",
  },
  {
    id: "log-3",
    action: "INSPECTION_COMPLETED",
    table_name: "inspections",
    record_id: "RL-DEV-001",
    actor_name: "Kavita Sen",
    details: "MacBook Air M1 verified Grade A. Recommended offer ₹28,500.",
    timestamp: "2026-11-07T11:45:00Z",
    prev_hash: "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca7",
    hash: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b",
  },
  {
    id: "log-4",
    action: "PAYOUT_DISPATCHED",
    table_name: "payments",
    record_id: "PAY-IMPS-88102",
    actor_name: "Finance System",
    details: "Dispatched IMPS payout of ₹30,300 to Aarav Sharma for RL-PK-88102.",
    timestamp: "2026-11-08T16:30:00Z",
    prev_hash: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b",
    hash: "d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35",
  },
  {
    id: "log-5",
    action: "RECYCLING_MANIFEST_DISPATCHED",
    table_name: "recycling_manifests",
    record_id: "RL-RCY-2026-004",
    actor_name: "Dr. Vikram Seth",
    details: "Issued Form 6 Hazardous Waste Manifest for 186.2kg smelted copper ingots to Peenya Smelter.",
    timestamp: "2026-11-09T14:15:00Z",
    prev_hash: "d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35",
    hash: "a314e4efc5825bc5e24b0713b18567156942ad550e5051d95e0c52bb6c855a01",
  },
  {
    id: "log-6",
    action: "DEVICE_WIPE_CERTIFIED",
    table_name: "inspections",
    record_id: "RL-DEV-002",
    actor_name: "Kavita Sen (QA Bench 3)",
    details: "Cryptographic sanitization completed via DoD 5220.22-M 3-pass overwrite on 512GB NVMe SSD.",
    timestamp: "2026-11-10T09:40:00Z",
    prev_hash: "a314e4efc5825bc5e24b0713b18567156942ad550e5051d95e0c52bb6c855a01",
    hash: "c82efb1129b1d033a87ce803da574d32e92c24cba4fa41432f48348db49cb7ee",
  },
  {
    id: "log-7",
    action: "BULK_LOT_PUBLISHED",
    table_name: "wholesale_lots",
    record_id: "lot-5",
    actor_name: "Ramesh Kumar (Inventory)",
    details: "Published wholesale lot ThinkPad OEM Backlit Keyboard Assemblies (45 units).",
    timestamp: "2026-11-11T13:20:00Z",
    prev_hash: "c82efb1129b1d033a87ce803da574d32e92c24cba4fa41432f48348db49cb7ee",
    hash: "5d41402abc4b2a76b9719d911017c592a8310f5bb8fc0e649e322b27072ea9ef",
  },
  {
    id: "log-8",
    action: "PRODUCT_STORE_LISTED",
    table_name: "refurbished_products",
    record_id: "p-008",
    actor_name: "Refurbishment Team",
    details: "Published Lenovo ThinkCentre M720q Tiny to Refurbished Store at ₹16,999 with 1-year warranty.",
    timestamp: "2026-11-12T15:00:00Z",
    prev_hash: "5d41402abc4b2a76b9719d911017c592a8310f5bb8fc0e649e322b27072ea9ef",
    hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  },
];

// Storage state
let staffList: StaffMember[] = [...seedStaff];
let vendorList: VendorApplication[] = [...seedVendors];
let usersList: PlatformUser[] = [...seedUsers];
let auditLogsList: AuditLogItem[] = [...seedAuditLogs];

// Admin Service API
export async function getAdminMetrics() {
  const allPickups = await getAllPickups();
  const pendingAssignment = allPickups.filter((p) => p.status === "pickup_requested").length;
  const inProgress = allPickups.filter(
    (p) =>
      p.status === "collection_assigned" ||
      p.status === "pickup_scheduled" ||
      p.status === "picked_up" ||
      p.status === "received_at_facility" ||
      p.status === "inspection"
  ).length;
  const completed = allPickups.filter((p) => p.status === "completed").length;
  const pendingVendorsCount = vendorList.filter((v) => v.verification_status === "pending").length;

  return {
    totalSubmissions: allPickups.length,
    pendingAssignment,
    inProgress,
    completed,
    pendingVendorsCount,
    totalStaff: staffList.filter((s) => s.is_active).length,
    totalUsers: usersList.length,
  };
}

// Staff APIs
export async function getStaffMembers(): Promise<StaffMember[]> {
  return [...staffList];
}

export async function addStaffMember(data: {
  name: string;
  email: string;
  phone: string;
  zone: string;
  vehicle_type: string;
  vehicle_no: string;
}): Promise<StaffMember> {
  const newStaff: StaffMember = {
    id: `staff-${Date.now()}`,
    name: data.name,
    email: data.email,
    phone: data.phone,
    zone: data.zone,
    vehicle_type: data.vehicle_type,
    vehicle_no: data.vehicle_no,
    active_pickups_count: 0,
    completed_pickups_count: 0,
    is_active: true,
    is_demo: true,
  };

  staffList.push(newStaff);

  // Add user record
  usersList.push({
    id: newStaff.id,
    full_name: data.name,
    email: data.email,
    phone: data.phone,
    role: "collection_staff",
    is_active: true,
    is_demo: true,
    created_at: new Date().toISOString(),
  });

  // Log audit
  auditLogsList.unshift({
    id: `log-${Date.now()}`,
    action: "STAFF_CREATED",
    table_name: "staff_profiles",
    record_id: newStaff.id,
    actor_name: "Dr. Vikram Seth",
    details: `Added new collection staff member ${data.name} for ${data.zone}.`,
    timestamp: new Date().toISOString(),
  });

  return newStaff;
}

// Vendor APIs
export async function getVendorApplications(): Promise<VendorApplication[]> {
  return [...vendorList];
}

export async function verifyVendor(
  vendorId: string,
  verifiedBy: string = "Dr. Vikram Seth",
  notes?: string
): Promise<VendorApplication | null> {
  const vendor = vendorList.find((v) => v.id === vendorId);
  if (!vendor) return null;

  vendor.verification_status = "verified";
  vendor.verified_by = verifiedBy;
  vendor.verified_at = new Date().toISOString();
  if (notes) vendor.verification_notes = notes;

  auditLogsList.unshift({
    id: `log-${Date.now()}`,
    action: "VENDOR_VERIFIED",
    table_name: "vendor_profiles",
    record_id: vendor.id,
    actor_name: verifiedBy,
    details: `Verified ${vendor.business_name} (GST: ${vendor.registration_no}). Vendor portal unlocked.`,
    timestamp: new Date().toISOString(),
  });

  return vendor;
}

export async function rejectVendor(
  vendorId: string,
  reason: string,
  rejectedBy: string = "Dr. Vikram Seth"
): Promise<VendorApplication | null> {
  const vendor = vendorList.find((v) => v.id === vendorId);
  if (!vendor) return null;

  vendor.verification_status = "rejected";
  vendor.verification_notes = reason;
  vendor.verified_by = rejectedBy;
  vendor.verified_at = new Date().toISOString();

  auditLogsList.unshift({
    id: `log-${Date.now()}`,
    action: "VENDOR_REJECTED",
    table_name: "vendor_profiles",
    record_id: vendor.id,
    actor_name: rejectedBy,
    details: `Rejected vendor application for ${vendor.business_name}. Reason: ${reason}`,
    timestamp: new Date().toISOString(),
  });

  return vendor;
}

// Pickup Assignment & Status Transition APIs
export async function assignPickup(
  referenceNo: string,
  staffId: string,
  staffName: string,
  scheduledDate?: string,
  timeSlot?: string
): Promise<PickupWithDetails | null> {
  const allPickups = await getAllPickups();
  const pickup = allPickups.find((p) => p.reference_no === referenceNo);
  if (!pickup) return null;

  pickup.assigned_staff_name = staffName;
  pickup.status = "collection_assigned";
  if (scheduledDate) pickup.scheduled_date = scheduledDate;
  if (timeSlot) pickup.scheduled_time_slot = timeSlot;

  pickup.history.push({
    id: `hist-${Date.now()}`,
    pickup_id: pickup.id,
    from_status: "pickup_requested",
    to_status: "collection_assigned",
    actor_name: "Dr. Vikram Seth (Admin)",
    notes: `Assigned doorstep collection route to ${staffName}. Route dispatch confirmed.`,
    created_at: new Date().toISOString(),
  });

  // Update staff active count
  const staff = staffList.find((s) => s.id === staffId);
  if (staff) {
    staff.active_pickups_count += 1;
  }

  auditLogsList.unshift({
    id: `log-${Date.now()}`,
    action: "PICKUP_ASSIGNED",
    table_name: "pickup_requests",
    record_id: pickup.reference_no,
    actor_name: "Dr. Vikram Seth",
    details: `Assigned pickup ${pickup.reference_no} (${pickup.address.city}) to ${staffName}.`,
    timestamp: new Date().toISOString(),
  });

  return pickup;
}

export async function advancePickupStatus(
  referenceNo: string,
  nextStatus: PickupStatus,
  notes: string,
  actorName: string = "Operations Staff"
): Promise<PickupWithDetails | null> {
  const allPickups = await getAllPickups();
  const pickup = allPickups.find((p) => p.reference_no === referenceNo);
  if (!pickup) return null;

  const prev = pickup.status;
  pickup.status = nextStatus;

  pickup.history.push({
    id: `hist-${Date.now()}`,
    pickup_id: pickup.id,
    from_status: prev,
    to_status: nextStatus,
    actor_name: actorName,
    notes,
    created_at: new Date().toISOString(),
  });

  auditLogsList.unshift({
    id: `log-${Date.now()}`,
    action: "PICKUP_STATUS_UPDATE",
    table_name: "pickup_requests",
    record_id: pickup.reference_no,
    actor_name: actorName,
    details: `Transitioned ${pickup.reference_no} from ${prev} to ${nextStatus}.`,
    timestamp: new Date().toISOString(),
  });

  return pickup;
}

// User Directory APIs
export async function getPlatformUsers(): Promise<PlatformUser[]> {
  return [...usersList];
}

export async function toggleUserStatus(userId: string): Promise<PlatformUser | null> {
  const user = usersList.find((u) => u.id === userId);
  if (!user) return null;

  user.is_active = !user.is_active;

  auditLogsList.unshift({
    id: `log-${Date.now()}`,
    action: user.is_active ? "USER_ACTIVATED" : "USER_SUSPENDED",
    table_name: "profiles",
    record_id: user.id,
    actor_name: "Dr. Vikram Seth",
    details: `${user.is_active ? "Reactivated" : "Suspended"} account access for ${user.full_name} (${user.email}).`,
    timestamp: new Date().toISOString(),
  });

  return user;
}

// Audit Logs API
export async function getAuditLogs(): Promise<AuditLogItem[]> {
  return [...auditLogsList];
}

