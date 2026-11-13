export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "customer" | "collection_staff" | "vendor" | "admin";
export type VendorVerificationStatus = "pending" | "verified" | "rejected";
export type SubmissionType = "sell" | "donate";
export type PickupStatus =
  | "pickup_requested"
  | "collection_assigned"
  | "pickup_scheduled"
  | "picked_up"
  | "received_at_facility"
  | "inspection"
  | "processing"
  | "completed"
  | "pickup_failed"
  | "cancelled";

export type ProcessingOutcome = "refurbishment" | "bulk_parts_recovery" | "recycling";
export type RefurbStatus = "queued" | "in_repair" | "testing" | "qc_pending" | "approved" | "rejected";
export type ConditionGrade = "A" | "B" | "C" | "D" | "parts";
export type OrderStatus = "pending" | "paid" | "processing" | "shipped" | "delivered" | "cancelled";
export type VendorOrderStatus = "requested" | "quoted" | "confirmed" | "paid" | "dispatched" | "completed" | "cancelled";
export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";
export type PaymentMode = "demo" | "live";
export type RecyclingStatus = "pending_dispatch" | "in_transit" | "received_by_partner" | "processed" | "certified";

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

export interface VendorProfile {
  id: string;
  business_name: string;
  registration_no: string;
  business_type: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  verification_status: VendorVerificationStatus;
  verification_notes?: string;
  verified_by?: string;
  verified_at?: string;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  street_address: string;
  apartment_suite?: string;
  city: string;
  state: string;
  postal_code: string;
  landmark?: string;
  contact_phone: string;
  is_default: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon_name?: string;
  is_active: boolean;
}

export interface EwasteSubmission {
  id: string;
  reference_no: string;
  user_id: string;
  submission_type: SubmissionType;
  total_items: number;
  estimated_offer?: number;
  final_offer?: number;
  is_offer_accepted?: boolean;
  payout_status: PaymentStatus;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

export interface SubmissionItem {
  id: string;
  submission_id: string;
  category_id?: string;
  brand: string;
  model_name: string;
  approximate_age_years?: number;
  condition_description: string;
  powers_on: boolean;
  has_charger: boolean;
  serial_number?: string;
  images?: string[];
}

export interface PickupRequest {
  id: string;
  reference_no: string;
  submission_id: string;
  user_id: string;
  address_id: string;
  assigned_staff_id?: string;
  scheduled_date: string;
  scheduled_time_slot: string;
  status: PickupStatus;
  failure_reason?: string;
  cancellation_reason?: string;
  collection_photos?: string[];
  handover_confirmed_at?: string;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

export interface PickupStatusHistory {
  id: string;
  pickup_id: string;
  from_status?: PickupStatus;
  to_status: PickupStatus;
  actor_id?: string;
  actor_name: string;
  notes?: string;
  created_at: string;
}

export interface Inspection {
  id: string;
  item_id: string;
  inspector_id: string;
  physical_condition: string;
  power_status: string;
  screen_condition: string;
  battery_condition: string;
  battery_health_percent?: number;
  component_condition: string;
  missing_components?: string[];
  inspector_notes?: string;
  outcome: ProcessingOutcome;
  outcome_reason: string;
  recommended_offer?: number;
  is_demo: boolean;
  inspected_at: string;
}

export interface RefurbishmentJob {
  id: string;
  inspection_id: string;
  technician_id?: string;
  status: RefurbStatus;
  repair_requirements: string;
  total_parts_cost: number;
  labor_cost: number;
  quality_checklist: Record<string, boolean>;
  qc_approved_by?: string;
  qc_approved_at?: string;
  qc_notes?: string;
  is_demo: boolean;
}

export interface RefurbishedProduct {
  id: string;
  refurb_job_id?: string;
  category_id?: string;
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
  is_published: boolean;
  is_demo: boolean;
  images?: string[];
}

export interface BulkLot {
  id: string;
  lot_number: string;
  title: string;
  slug: string;
  category_id?: string;
  total_units: number;
  available_units: number;
  min_purchase_qty: number;
  bulk_price: number;
  condition_summary: string;
  salvageable_components: string[];
  is_published: boolean;
  is_demo: boolean;
  images?: string[];
}

export interface VendorQuotation {
  id: string;
  reference_no: string;
  vendor_id: string;
  lot_id: string;
  requested_units: number;
  vendor_proposed_price?: number;
  admin_quoted_price?: number;
  status: string;
  admin_notes?: string;
  is_demo: boolean;
  created_at: string;
}

export interface VendorOrder {
  id: string;
  order_number: string;
  vendor_id: string;
  lot_id: string;
  units_purchased: number;
  total_amount: number;
  status: VendorOrderStatus;
  payment_mode: PaymentMode;
  is_demo: boolean;
  created_at: string;
}

export interface RecyclingPartner {
  id: string;
  name: string;
  registration_number: string;
  facility_type: string;
  certifications: string[];
  accepted_materials: string[];
  contact_person: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  is_active: boolean;
  is_demo: boolean;
  created_at: string;
}

export interface RecyclingRecord {
  id: string;
  manifest_number: string;
  partner_id: string;
  material_type: string;
  weight_kg: number;
  total_units: number;
  status: RecyclingStatus;
  dispatch_date?: string;
  completion_date?: string;
  certificate_number?: string;
  certificate_url?: string;
  is_demo: boolean;
}

export interface AuditLog {
  id: string;
  actor_id?: string;
  action: string;
  table_name: string;
  record_id: string;
  old_data?: Json;
  new_data?: Json;
  hash?: string;
  created_at: string;
}

export type TransactionType = "customer_payout" | "store_order" | "vendor_wholesale";

export interface PaymentTransaction {
  id: string;
  transaction_number: string;
  type: TransactionType;
  related_record_id: string;
  related_reference: string;
  beneficiary_or_payer: string;
  amount: number;
  payment_method: string;
  utr_number?: string;
  status: PaymentStatus;
  payment_mode: PaymentMode;
  notes?: string;
  is_demo: boolean;
  created_at: string;
  settled_at?: string;
}

export type NotificationType =
  | "pickup_assigned"
  | "pickup_completed"
  | "inspection_finished"
  | "offer_received"
  | "offer_accepted"
  | "payment_processed"
  | "vendor_quotation_ready"
  | "order_dispatched"
  | "system_alert";

export interface NotificationItem {
  id: string;
  recipient_role: UserRole | "all";
  recipient_id?: string;
  recipient_name?: string;
  title: string;
  message: string;
  type: NotificationType;
  link_url?: string;
  is_read: boolean;
  is_demo: boolean;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  session_id: string;
  role: "user" | "assistant" | "system";
  content: string;
  suggested_action?: {
    label: string;
    href: string;
    icon?: string;
  } | null;
  created_at: string;
}

export interface ChatSession {
  id: string;
  user_id?: string | null;
  title: string;
  created_at: string;
  updated_at: string;
  messages?: ChatMessage[];
}


