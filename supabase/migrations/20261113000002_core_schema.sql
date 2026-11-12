-- ReLoop E-Waste Circular Platform
-- Migration: 20261113000002_core_schema.sql
-- Description: Core schema tables, enums, triggers, and pickup history automations

-- 1. Enums
DO $$ BEGIN
  CREATE TYPE submission_type AS ENUM ('sell', 'donate');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE pickup_status AS ENUM (
    'pickup_requested',
    'collection_assigned',
    'pickup_scheduled',
    'picked_up',
    'received_at_facility',
    'inspection',
    'processing',
    'completed',
    'pickup_failed',
    'cancelled'
  );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE processing_outcome AS ENUM (
    'refurbishment',
    'bulk_parts_recovery',
    'recycling'
  );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE refurb_status AS ENUM (
    'queued',
    'in_repair',
    'testing',
    'qc_pending',
    'approved',
    'rejected'
  );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE condition_grade AS ENUM ('A', 'B', 'C', 'D', 'parts');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE order_status AS ENUM (
    'pending',
    'paid',
    'processing',
    'shipped',
    'delivered',
    'cancelled'
  );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE vendor_order_status AS ENUM (
    'requested',
    'quoted',
    'confirmed',
    'paid',
    'dispatched',
    'completed',
    'cancelled'
  );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE payment_mode AS ENUM ('demo', 'live');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE recycling_status AS ENUM (
    'pending_dispatch',
    'in_transit',
    'received_by_partner',
    'processed',
    'certified'
  );
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 2. Addresses Table
CREATE TABLE IF NOT EXISTS public.addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  label text NOT NULL DEFAULT 'Home', -- e.g. Home, Office, Warehouse
  street_address text NOT NULL,
  apartment_suite text,
  city text NOT NULL,
  state text NOT NULL,
  postal_code text NOT NULL,
  landmark text,
  contact_phone text NOT NULL,
  is_default boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_addresses_user ON public.addresses(user_id);

-- 3. Technicians Table
CREATE TABLE IF NOT EXISTS public.technicians (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  specialization text NOT NULL, -- Laptops, Logic Boards, Mobile Displays, Power Units
  certifications text[],
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Device Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  description text,
  icon_name text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Customer E-Waste Submissions Table
CREATE TABLE IF NOT EXISTS public.ewaste_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_no text NOT NULL UNIQUE, -- e.g. RL-SUB-10821
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  submission_type submission_type NOT NULL DEFAULT 'sell', -- sell or donate
  total_items integer NOT NULL DEFAULT 1,
  estimated_offer numeric(10, 2), -- Tentative post-inspection range, never fabricated instant
  final_offer numeric(10, 2),     -- Determined post-diagnostic inspection
  is_offer_accepted boolean,
  payout_status payment_status NOT NULL DEFAULT 'pending',
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_submissions_user ON public.ewaste_submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_ref ON public.ewaste_submissions(reference_no);

-- 6. Submission Items (Per-Device Intake)
CREATE TABLE IF NOT EXISTS public.submission_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES public.ewaste_submissions(id) ON DELETE CASCADE,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  brand text NOT NULL,
  model_name text NOT NULL,
  approximate_age_years integer,
  condition_description text NOT NULL,
  powers_on boolean NOT NULL DEFAULT true,
  has_charger boolean NOT NULL DEFAULT false,
  serial_number text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_sub_items_sub ON public.submission_items(submission_id);

-- 7. Submission Item Photos
CREATE TABLE IF NOT EXISTS public.submission_item_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid NOT NULL REFERENCES public.submission_items(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  image_url text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 8. Pickup Requests Table
CREATE TABLE IF NOT EXISTS public.pickup_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_no text NOT NULL UNIQUE, -- e.g. RL-PK-88102
  submission_id uuid NOT NULL REFERENCES public.ewaste_submissions(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  address_id uuid NOT NULL REFERENCES public.addresses(id),
  assigned_staff_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  scheduled_date date NOT NULL,
  scheduled_time_slot text NOT NULL, -- e.g. '09:00 - 12:00', '14:00 - 17:00'
  status pickup_status NOT NULL DEFAULT 'pickup_requested',
  failure_reason text,
  cancellation_reason text,
  collection_photos text[],
  handover_confirmed_at timestamptz,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_pickups_user ON public.pickup_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_pickups_staff ON public.pickup_requests(assigned_staff_id);
CREATE INDEX IF NOT EXISTS idx_pickups_status ON public.pickup_requests(status);

-- 9. Pickup Status History Table (Immutable Audit Trail - Section 7.1)
CREATE TABLE IF NOT EXISTS public.pickup_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pickup_id uuid NOT NULL REFERENCES public.pickup_requests(id) ON DELETE CASCADE,
  from_status pickup_status,
  to_status pickup_status NOT NULL,
  actor_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  actor_name text NOT NULL DEFAULT 'System',
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_pickup_history ON public.pickup_status_history(pickup_id);

-- Trigger: Automatically write to pickup_status_history whenever status changes
CREATE OR REPLACE FUNCTION public.track_pickup_status_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF (TG_OP = 'INSERT') OR (OLD.status IS DISTINCT FROM NEW.status) THEN
    INSERT INTO public.pickup_status_history (
      pickup_id,
      from_status,
      to_status,
      actor_id,
      actor_name,
      notes
    ) VALUES (
      NEW.id,
      CASE WHEN TG_OP = 'INSERT' THEN null ELSE OLD.status END,
      NEW.status,
      auth.uid(),
      COALESCE((SELECT full_name FROM public.profiles WHERE id = auth.uid()), 'System Coordinator'),
      CASE 
        WHEN NEW.status = 'pickup_failed' THEN NEW.failure_reason
        WHEN NEW.status = 'cancelled' THEN NEW.cancellation_reason
        ELSE 'Milestone update recorded'
      END
    );
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trigger_track_pickup_status ON public.pickup_requests;
CREATE TRIGGER trigger_track_pickup_status
  AFTER INSERT OR UPDATE OF status ON public.pickup_requests
  FOR EACH ROW EXECUTE FUNCTION public.track_pickup_status_change();

-- 10. Individual Device Inspections (Section 7.2)
CREATE TABLE IF NOT EXISTS public.inspections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid NOT NULL REFERENCES public.submission_items(id) ON DELETE CASCADE,
  inspector_id uuid NOT NULL REFERENCES auth.users(id),
  physical_condition text NOT NULL,
  power_status text NOT NULL,
  screen_condition text NOT NULL,
  battery_condition text NOT NULL,
  battery_health_percent integer,
  component_condition text NOT NULL,
  missing_components text[],
  inspector_notes text,
  outcome processing_outcome NOT NULL, -- Refurbishment, Bulk Parts, or Recycling
  outcome_reason text NOT NULL,
  recommended_offer numeric(10, 2),
  is_demo boolean NOT NULL DEFAULT false,
  inspected_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_inspections_item ON public.inspections(item_id);
CREATE INDEX IF NOT EXISTS idx_inspections_outcome ON public.inspections(outcome);

-- 11. Inspection Photos
CREATE TABLE IF NOT EXISTS public.inspection_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id uuid NOT NULL REFERENCES public.inspections(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  image_url text NOT NULL,
  caption text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 12. Refurbishment Jobs (Section 7.3)
CREATE TABLE IF NOT EXISTS public.refurbishment_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id uuid NOT NULL REFERENCES public.inspections(id) ON DELETE CASCADE,
  technician_id uuid REFERENCES public.technicians(id) ON DELETE SET NULL,
  status refurb_status NOT NULL DEFAULT 'queued',
  repair_requirements text NOT NULL,
  total_parts_cost numeric(10, 2) NOT NULL DEFAULT 0.00,
  labor_cost numeric(10, 2) NOT NULL DEFAULT 0.00,
  quality_checklist jsonb NOT NULL DEFAULT '{}'::jsonb, -- e.g. { "screen": true, "battery": true, "thermal": true, "wifi": true }
  qc_approved_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  qc_approved_at timestamptz,
  qc_notes text,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_refurb_status ON public.refurbishment_jobs(status);

-- 13. Refurbishment Parts & Images
CREATE TABLE IF NOT EXISTS public.refurbishment_parts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.refurbishment_jobs(id) ON DELETE CASCADE,
  part_name text NOT NULL, -- e.g. OEM Hinge, 57Wh Battery, Thermal Pad
  part_number text,
  cost numeric(10, 2) NOT NULL,
  supplier text,
  installed_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.refurbishment_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.refurbishment_jobs(id) ON DELETE CASCADE,
  image_type text NOT NULL, -- 'before', 'after', 'bench_test'
  storage_path text NOT NULL,
  image_url text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 14. Refurbished Store Products (Section 5.2 & 7.3)
CREATE TABLE IF NOT EXISTS public.refurbished_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  refurb_job_id uuid REFERENCES public.refurbishment_jobs(id) ON DELETE SET NULL,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  brand text NOT NULL,
  model text NOT NULL,
  condition_grade condition_grade NOT NULL DEFAULT 'A',
  specs jsonb NOT NULL DEFAULT '{}'::jsonb, -- CPU, RAM, Storage, Screen, GPU
  refurbishment_history text NOT NULL,     -- What was repaired, replaced, and tested
  original_price numeric(10, 2) NOT NULL,
  selling_price numeric(10, 2) NOT NULL,
  warranty_months integer NOT NULL DEFAULT 6,
  inventory_count integer NOT NULL DEFAULT 1,
  is_published boolean NOT NULL DEFAULT true,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_store_products_grade ON public.refurbished_products(condition_grade);
CREATE INDEX IF NOT EXISTS idx_store_products_published ON public.refurbished_products(is_published);

CREATE TABLE IF NOT EXISTS public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.refurbished_products(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  is_primary boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 15. Carts & Cart Items
CREATE TABLE IF NOT EXISTS public.carts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id uuid NOT NULL REFERENCES public.carts(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.refurbished_products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(cart_id, product_id)
);

-- 16. Customer Orders & Order Items
CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE, -- e.g. RL-ORD-90214
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  shipping_address_id uuid REFERENCES public.addresses(id),
  subtotal numeric(10, 2) NOT NULL,
  tax numeric(10, 2) NOT NULL DEFAULT 0.00,
  shipping_fee numeric(10, 2) NOT NULL DEFAULT 0.00,
  total_amount numeric(10, 2) NOT NULL,
  status order_status NOT NULL DEFAULT 'pending',
  payment_mode payment_mode NOT NULL DEFAULT 'demo',
  tracking_number text,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_orders_user ON public.orders(user_id);

CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.refurbished_products(id),
  price numeric(10, 2) NOT NULL,
  quantity integer NOT NULL DEFAULT 1
);

-- 17. Wholesale Bulk Lots (Vendor Portal - Section 7.4)
CREATE TABLE IF NOT EXISTS public.bulk_lots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lot_number text NOT NULL UNIQUE, -- e.g. LOT-2026-08
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  total_units integer NOT NULL,
  available_units integer NOT NULL,
  min_purchase_qty integer NOT NULL DEFAULT 1,
  bulk_price numeric(10, 2) NOT NULL,
  condition_summary text NOT NULL,
  salvageable_components text[] NOT NULL, -- e.g. ['OLED Panels', 'Motherboards', 'DDR4 RAM', 'Chassis']
  is_published boolean NOT NULL DEFAULT true,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.bulk_lot_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lot_id uuid NOT NULL REFERENCES public.bulk_lots(id) ON DELETE CASCADE,
  inspection_id uuid NOT NULL REFERENCES public.inspections(id) ON DELETE RESTRICT,
  device_model text NOT NULL,
  diagnosis text NOT NULL
);

CREATE TABLE IF NOT EXISTS public.bulk_lot_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lot_id uuid NOT NULL REFERENCES public.bulk_lots(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  display_order integer NOT NULL DEFAULT 0
);

-- 18. Vendor Quotations & Purchase Requests
CREATE TABLE IF NOT EXISTS public.vendor_quotations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_no text NOT NULL UNIQUE,
  vendor_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lot_id uuid NOT NULL REFERENCES public.bulk_lots(id) ON DELETE CASCADE,
  requested_units integer NOT NULL,
  vendor_proposed_price numeric(10, 2),
  admin_quoted_price numeric(10, 2),
  status text NOT NULL DEFAULT 'under_review', -- 'under_review', 'quoted', 'accepted', 'declined'
  admin_notes text,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.vendor_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE, -- e.g. B2B-ORD-4491
  vendor_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lot_id uuid NOT NULL REFERENCES public.bulk_lots(id) ON DELETE RESTRICT,
  units_purchased integer NOT NULL,
  total_amount numeric(10, 2) NOT NULL,
  status vendor_order_status NOT NULL DEFAULT 'requested',
  payment_mode payment_mode NOT NULL DEFAULT 'demo',
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Trigger: Atomic inventory decrement on confirmed vendor order (Section 7.4)
CREATE OR REPLACE FUNCTION public.decrement_lot_inventory_on_order()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.status = 'confirmed' AND (OLD.status IS NULL OR OLD.status <> 'confirmed') THEN
    UPDATE public.bulk_lots
    SET available_units = available_units - NEW.units_purchased,
        updated_at = now()
    WHERE id = NEW.lot_id AND available_units >= NEW.units_purchased;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Insufficient lot inventory available for purchase quantity';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trigger_decrement_lot ON public.vendor_orders;
CREATE TRIGGER trigger_decrement_lot
  AFTER INSERT OR UPDATE OF status ON public.vendor_orders
  FOR EACH ROW EXECUTE FUNCTION public.decrement_lot_inventory_on_order();

-- 19. B2B Invoices Table
CREATE TABLE IF NOT EXISTS public.invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number text NOT NULL UNIQUE,
  order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE,
  vendor_order_id uuid REFERENCES public.vendor_orders(id) ON DELETE CASCADE,
  recipient_name text NOT NULL,
  recipient_gst text,
  total_amount numeric(10, 2) NOT NULL,
  pdf_storage_path text,
  is_demo boolean NOT NULL DEFAULT false,
  issued_at timestamptz NOT NULL DEFAULT now()
);

-- 20. Recycling Partners & Records (Section 7.5)
CREATE TABLE IF NOT EXISTS public.recycling_partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_name text NOT NULL UNIQUE,
  contact_person text NOT NULL,
  contact_email text NOT NULL,
  contact_phone text NOT NULL,
  certifications text[] NOT NULL, -- e.g. ['R2v3 Certified', 'e-Stewards', 'ISO 14001']
  accepted_materials text[] NOT NULL, -- e.g. ['Batteries', 'CRT Glass', 'Shredded PCBs', 'Plastic Casings']
  facility_address text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.recycling_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  manifest_number text NOT NULL UNIQUE, -- e.g. RCY-MAN-2026-042
  partner_id uuid NOT NULL REFERENCES public.recycling_partners(id),
  material_type text NOT NULL,
  weight_kg numeric(10, 2) NOT NULL,
  total_units integer NOT NULL,
  status recycling_status NOT NULL DEFAULT 'pending_dispatch',
  dispatch_date date,
  completion_date date,
  certificate_storage_path text, -- Green recycling certificate PDF upload
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 21. Payments Abstraction Table (Section 12)
CREATE TABLE IF NOT EXISTS public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_reference text NOT NULL UNIQUE,
  order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE,
  vendor_order_id uuid REFERENCES public.vendor_orders(id) ON DELETE CASCADE,
  submission_payout_id uuid REFERENCES public.ewaste_submissions(id) ON DELETE CASCADE,
  amount numeric(10, 2) NOT NULL,
  currency text NOT NULL DEFAULT 'INR',
  payment_method text NOT NULL DEFAULT 'UPI',
  payment_mode payment_mode NOT NULL DEFAULT 'demo', -- demo or live
  status payment_status NOT NULL DEFAULT 'completed',
  is_demo boolean NOT NULL DEFAULT false,
  gateway_response jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 22. In-App Notifications
CREATE TABLE IF NOT EXISTS public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  message text NOT NULL,
  link_url text,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON public.notifications(user_id, is_read);

-- 23. Public Contact Messages
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  is_resolved boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 24. EcoGuide Chat Sessions & Messages (Section 9)
CREATE TABLE IF NOT EXISTS public.chat_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT 'New Conversation',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.chat_sessions(id) ON DELETE CASCADE,
  role text NOT NULL, -- 'user' or 'assistant'
  content text NOT NULL,
  suggested_action text, -- Optional contextual CTA button
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session ON public.chat_messages(session_id);

-- 25. Platform Audit Logs (Section 8)
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  action text NOT NULL,       -- e.g. 'vendor_verified', 'inspection_outcome_assigned', 'order_paid'
  table_name text NOT NULL,   -- e.g. 'vendor_profiles', 'inspections', 'orders'
  record_id text NOT NULL,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON public.audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_table ON public.audit_logs(table_name);

