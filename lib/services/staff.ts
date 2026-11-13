import { PickupStatus } from "@/types/database";
import { getAllPickups, PickupWithDetails } from "./db";

export interface DoorstepCollectionInput {
  referenceNo: string;
  itemBarcodes: Record<string, string>; // itemId -> barcode (e.g. RL-DEV-88102-1)
  verifiedItemCount: number;
  collectionPhotos: string[];
  staffNotes: string;
}

export interface FailedPickupInput {
  referenceNo: string;
  reason: string;
  notes: string;
}

export interface HubHandoverInput {
  pickupReferences: string[];
  hubBay: string;
  receiverStaffName: string;
}

// Initial active van run seeds for Collection Staff (Rajesh Kumar - Tata Ace EV KA-01-EV-4421)
let extraStaffPickups: PickupWithDetails[] = [
  {
    id: "pk-staff-active-01",
    reference_no: "RL-PK-88114",
    submission_id: "sub-staff-01",
    user_id: "demo-user-customer-001",
    customer_name: "Ananya Deshmukh",
    contact_phone: "9845011234",
    address: {
      street_address: "42, 4th Cross, 5th Block",
      apartment_suite: "Near Jyoti Nivas College",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560034",
      landmark: "Opposite Empire Restaurant",
    },
    scheduled_date: new Date().toISOString().split("T")[0], // Today
    scheduled_time_slot: "09:00 - 12:00 (Morning)",
    status: "pickup_scheduled",
    submission_type: "sell",
    total_items: 2,
    payout_status: "pending",
    is_demo: true,
    assigned_staff_name: "Rajesh Kumar (Field Logistics)",
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    updated_at: new Date().toISOString(),
    items: [
      {
        id: "item-st-01",
        category_id: "c-1",
        category_name: "Laptops & Notebooks",
        brand: "Lenovo",
        model_name: "ThinkPad T480 (Core i5 / 16GB)",
        approximate_age_years: 4,
        condition_description: "Powers on cleanly, battery retains ~2 hours, original 65W USB-C charger included.",
        powers_on: true,
        has_charger: true,
        serial_number: "PF18M92Q",
        images: [
          "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
        ],
      },
      {
        id: "item-st-02",
        category_id: "c-2",
        category_name: "Smartphones & Tablets",
        brand: "Apple",
        model_name: "iPhone 11 (64GB Black)",
        approximate_age_years: 4,
        condition_description: "Front screen cracked at upper right corner, FaceID operational, powers on.",
        powers_on: true,
        has_charger: false,
        serial_number: "DNPLK489N735",
        images: [
          "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&auto=format&fit=crop&q=80",
        ],
      },
    ],
    history: [
      {
        id: "hist-st-1",
        pickup_id: "pk-staff-active-01",
        to_status: "pickup_requested",
        actor_name: "Ananya Deshmukh (Customer)",
        notes: "Intake request submitted for 2 devices via SELL pathway.",
        created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
      },
      {
        id: "hist-st-2",
        pickup_id: "pk-staff-active-01",
        from_status: "pickup_requested",
        to_status: "collection_assigned",
        actor_name: "Dr. Vikram Seth (Admin)",
        notes: "Assigned Indiranagar & Koramangala route to Rajesh Kumar (Van-04).",
        created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
      },
      {
        id: "hist-st-3",
        pickup_id: "pk-staff-active-01",
        from_status: "collection_assigned",
        to_status: "pickup_scheduled",
        actor_name: "System Dispatcher",
        notes: "Doorstep arrival scheduled for today during 09:00 - 12:00 window.",
        created_at: new Date(Date.now() - 3600000 * 12).toISOString(),
      },
    ],
  },
  {
    id: "pk-staff-active-02",
    reference_no: "RL-PK-88118",
    submission_id: "sub-staff-02",
    user_id: "demo-user-customer-001",
    customer_name: "Siddharth Rao",
    contact_phone: "9822199441",
    address: {
      street_address: "108 Palm Meadows, HAL 2nd Stage",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560008",
      landmark: "Near Leela Palace",
    },
    scheduled_date: new Date().toISOString().split("T")[0], // Today
    scheduled_time_slot: "09:00 - 12:00 (Morning)",
    status: "picked_up",
    submission_type: "donate",
    total_items: 1,
    payout_status: "completed",
    is_demo: true,
    assigned_staff_name: "Rajesh Kumar (Field Logistics)",
    created_at: new Date(Date.now() - 3600000 * 30).toISOString(),
    updated_at: new Date().toISOString(),
    items: [
      {
        id: "item-st-03",
        category_id: "c-3",
        category_name: "Desktops & Workstations",
        brand: "HP",
        model_name: "Pavilion Slimline Desktop Tower",
        approximate_age_years: 9,
        condition_description: "Non-bootable, heavy steel chassis, donated for responsible copper/gold trace reclamation.",
        powers_on: false,
        has_charger: true,
      },
    ],
    history: [
      {
        id: "hist-st-10",
        pickup_id: "pk-staff-active-02",
        to_status: "pickup_requested",
        actor_name: "Siddharth Rao (Customer)",
        notes: "Donation requested.",
        created_at: new Date(Date.now() - 3600000 * 30).toISOString(),
      },
      {
        id: "hist-st-11",
        pickup_id: "pk-staff-active-02",
        from_status: "pickup_requested",
        to_status: "picked_up",
        actor_name: "Rajesh Kumar (Field Logistics)",
        notes: "Collected at customer doorstep. Barcode RL-DEV-88118-01 applied. Unit in van cargo.",
        created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
      },
    ],
  },
];

export async function getStaffPickups(): Promise<PickupWithDetails[]> {
  const basePickups = await getAllPickups();
  // Filter for staff pickups or combine with extra staff seeds
  const combined = [...extraStaffPickups, ...basePickups];
  // Deduplicate by reference_no
  const seen = new Set<string>();
  return combined.filter((p) => {
    if (seen.has(p.reference_no)) return false;
    seen.add(p.reference_no);
    return true;
  });
}

export async function recordDoorstepCollection(
  input: DoorstepCollectionInput
): Promise<PickupWithDetails | null> {
  const all = await getStaffPickups();
  const pickup = all.find((p) => p.reference_no === input.referenceNo);
  if (!pickup) return null;

  pickup.status = "picked_up";
  pickup.total_items = input.verifiedItemCount;
  pickup.collection_photos = input.collectionPhotos;
  pickup.updated_at = new Date().toISOString();

  // Attach barcodes to items
  pickup.items.forEach((item, idx) => {
    const generatedBarcode =
      input.itemBarcodes[item.id] || `RL-DEV-${pickup.reference_no.replace("RL-PK-", "")}-0${idx + 1}`;
    item.serial_number = item.serial_number ? `${item.serial_number} [Tag: ${generatedBarcode}]` : generatedBarcode;
  });

  pickup.history.push({
    id: `hist-${Date.now()}`,
    pickup_id: pickup.id,
    from_status: "pickup_scheduled",
    to_status: "picked_up",
    actor_name: "Rajesh Kumar (Field Logistics)",
    notes: `Doorstep custody verified. ${input.verifiedItemCount} item(s) barcoded, sealed in anti-static transit bags. Staff note: ${input.staffNotes}`,
    created_at: new Date().toISOString(),
  });

  return pickup;
}

export async function recordFailedPickup(
  input: FailedPickupInput
): Promise<PickupWithDetails | null> {
  const all = await getStaffPickups();
  const pickup = all.find((p) => p.reference_no === input.referenceNo);
  if (!pickup) return null;

  pickup.status = "pickup_failed";
  pickup.failure_reason = input.reason;
  pickup.updated_at = new Date().toISOString();

  pickup.history.push({
    id: `hist-${Date.now()}`,
    pickup_id: pickup.id,
    from_status: "pickup_scheduled",
    to_status: "pickup_failed",
    actor_name: "Rajesh Kumar (Field Logistics)",
    notes: `Pickup attempt failed. Reason: ${input.reason}. Logistics remarks: ${input.notes}`,
    created_at: new Date().toISOString(),
  });

  return pickup;
}

export async function confirmHubHandover(
  input: HubHandoverInput
): Promise<PickupWithDetails[]> {
  const all = await getStaffPickups();
  const updatedPickups: PickupWithDetails[] = [];
  const now = new Date().toISOString();

  for (const ref of input.pickupReferences) {
    const pickup = all.find((p) => p.reference_no === ref);
    if (pickup && pickup.status === "picked_up") {
      pickup.status = "received_at_facility";
      pickup.handover_confirmed_at = now;
      pickup.updated_at = now;

      pickup.history.push({
        id: `hist-${Date.now()}-${pickup.id}`,
        pickup_id: pickup.id,
        from_status: "picked_up",
        to_status: "received_at_facility",
        actor_name: input.receiverStaffName || "Peenya Central Hub Intake",
        notes: `Custody handover confirmed at ${input.hubBay}. Unloaded from Electric Cargo Van KA-01-EV-4421 and scanned into Hardware Diagnostics intake queue.`,
        created_at: now,
      });

      updatedPickups.push(pickup);
    }
  }

  return updatedPickups;
}

