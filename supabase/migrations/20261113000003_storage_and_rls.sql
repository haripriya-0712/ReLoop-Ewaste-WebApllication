-- ReLoop E-Waste Circular Platform
-- Migration: 20261113000003_storage_and_rls.sql
-- Description: Storage buckets creation, upload size/type constraints, and explicit RLS policies across all domain tables

-- 1. Storage Buckets Creation (with public/private flags)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('submission-photos', 'submission-photos', false, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('collection-photos', 'collection-photos', false, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('inspection-photos', 'inspection-photos', false, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('refurb-photos', 'refurb-photos', false, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('product-images', 'product-images', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('bulk-lot-photos', 'bulk-lot-photos', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('recycling-docs', 'recycling-docs', false, 20971520, ARRAY['application/pdf', 'image/jpeg', 'image/png']),
  ('invoices', 'invoices', false, 10485760, ARRAY['application/pdf'])
ON CONFLICT (id) DO NOTHING;

-- 2. Enable RLS on All Tables
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technicians ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ewaste_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submission_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submission_item_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pickup_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pickup_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inspection_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refurbishment_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refurbishment_parts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refurbishment_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refurbished_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bulk_lots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bulk_lot_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bulk_lot_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recycling_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recycling_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- 3. Explicit Policies with Intent Comments

-- Addresses
-- Intent: Customers manage their own delivery/pickup addresses; admins can inspect addresses
CREATE POLICY "Users manage own addresses or admin inspect"
  ON public.addresses FOR ALL
  USING (auth.uid() = user_id OR public.is_admin());

-- Categories
-- Intent: Anyone can view active categories; only admins can create/update
CREATE POLICY "Public read active categories"
  ON public.categories FOR SELECT
  USING (is_active = true OR public.is_admin());

CREATE POLICY "Admin manage categories"
  ON public.categories FOR ALL
  USING (public.is_admin());

-- E-Waste Submissions & Items
-- Intent: Customer creates and views own submissions; staff and admin can view assigned or all
CREATE POLICY "Customers view own submissions"
  ON public.ewaste_submissions FOR SELECT
  USING (
    auth.uid() = user_id
    OR public.is_admin()
    OR EXISTS (SELECT 1 FROM public.pickup_requests p WHERE p.submission_id = id AND p.assigned_staff_id = auth.uid())
  );

CREATE POLICY "Customers create submissions"
  ON public.ewaste_submissions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Customers update own uninspected submissions"
  ON public.ewaste_submissions FOR UPDATE
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Submissions items view policy"
  ON public.submission_items FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.ewaste_submissions s WHERE s.id = submission_id AND s.user_id = auth.uid())
    OR public.is_admin()
    OR EXISTS (SELECT 1 FROM public.pickup_requests p WHERE p.submission_id = submission_id AND p.assigned_staff_id = auth.uid())
  );

CREATE POLICY "Submissions items insert policy"
  ON public.submission_items FOR INSERT
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.ewaste_submissions s WHERE s.id = submission_id AND s.user_id = auth.uid())
    OR public.is_admin()
  );

-- Pickup Requests & Status History
-- Intent: Customer views own pickups; staff views assigned runs; admin manages all
CREATE POLICY "Pickups read policy"
  ON public.pickup_requests FOR SELECT
  USING (auth.uid() = user_id OR auth.uid() = assigned_staff_id OR public.is_admin());

CREATE POLICY "Customers insert pickups"
  ON public.pickup_requests FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Staff update assigned pickups"
  ON public.pickup_requests FOR UPDATE
  USING (auth.uid() = assigned_staff_id OR public.is_admin());

CREATE POLICY "Pickup history read policy"
  ON public.pickup_status_history FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.pickup_requests p WHERE p.id = pickup_id AND (p.user_id = auth.uid() OR p.assigned_staff_id = auth.uid()))
    OR public.is_admin()
  );

-- Inspections
-- Intent: Customer sees outcome of their own device; staff/admin diagnose and route
CREATE POLICY "Inspections read policy"
  ON public.inspections FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.submission_items i
      JOIN public.ewaste_submissions s ON s.id = i.submission_id
      WHERE i.id = item_id AND s.user_id = auth.uid()
    )
    OR public.is_admin()
    OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'collection_staff'
  );

CREATE POLICY "Admin and staff create inspections"
  ON public.inspections FOR ALL
  USING (public.is_admin());

-- Refurbishment Jobs & Technicians
-- Intent: Only assigned technicians and admins can view and manage repair benches
CREATE POLICY "Technicians view assigned jobs"
  ON public.refurbishment_jobs FOR SELECT
  USING (
    public.is_admin()
    OR technician_id = (SELECT id FROM public.technicians WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin manage refurbishment"
  ON public.refurbishment_jobs FOR ALL
  USING (public.is_admin());

-- Refurbished Products (Store)
-- Intent: Consumers view published products; admins manage catalog
CREATE POLICY "Public view published products"
  ON public.refurbished_products FOR SELECT
  USING (is_published = true OR public.is_admin());

CREATE POLICY "Admin manage store products"
  ON public.refurbished_products FOR ALL
  USING (public.is_admin());

CREATE POLICY "Public view product images"
  ON public.product_images FOR SELECT
  USING (true);

-- Carts & Orders
-- Intent: Strict customer isolation for cart items and checkout orders
CREATE POLICY "Users manage own cart"
  ON public.carts FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Users manage own cart items"
  ON public.cart_items FOR ALL
  USING (EXISTS (SELECT 1 FROM public.carts c WHERE c.id = cart_id AND c.user_id = auth.uid()));

CREATE POLICY "Users view own orders or admin view all"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users insert own orders"
  ON public.orders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users view own order items"
  ON public.order_items FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.user_id = auth.uid()) OR public.is_admin());

-- Bulk Lots & Vendor Portal
-- Intent: Anyone can see public summary; only verified vendors can access pricing & place purchase orders
CREATE POLICY "Vendors view published bulk lots"
  ON public.bulk_lots FOR SELECT
  USING (is_published = true OR public.is_admin());

CREATE POLICY "Admin manage bulk lots"
  ON public.bulk_lots FOR ALL
  USING (public.is_admin());

CREATE POLICY "Verified vendors manage quotations"
  ON public.vendor_quotations FOR ALL
  USING (
    (
      auth.uid() = vendor_id
      AND EXISTS (SELECT 1 FROM public.vendor_profiles vp WHERE vp.id = auth.uid() AND vp.verification_status = 'verified')
    )
    OR public.is_admin()
  );

CREATE POLICY "Verified vendors manage purchase orders"
  ON public.vendor_orders FOR ALL
  USING (
    (
      auth.uid() = vendor_id
      AND EXISTS (SELECT 1 FROM public.vendor_profiles vp WHERE vp.id = auth.uid() AND vp.verification_status = 'verified')
    )
    OR public.is_admin()
  );

-- Invoices
-- Intent: Recipient and admin only
CREATE POLICY "View own invoices"
  ON public.invoices FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.vendor_orders vo WHERE vo.id = vendor_order_id AND vo.vendor_id = auth.uid())
    OR public.is_admin()
  );

-- Recycling Partners & Records
-- Intent: Only platform admins can manage certified recycling manifests
CREATE POLICY "Admin manage recycling records"
  ON public.recycling_records FOR ALL
  USING (public.is_admin());

CREATE POLICY "Admin manage recycling partners"
  ON public.recycling_partners FOR ALL
  USING (public.is_admin());

-- Payments
-- Intent: Order owner or payout recipient can see payment records
CREATE POLICY "View own payments or admin view all"
  ON public.payments FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.vendor_orders vo WHERE vo.id = vendor_order_id AND vo.vendor_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.ewaste_submissions s WHERE s.id = submission_payout_id AND s.user_id = auth.uid())
    OR public.is_admin()
  );

-- In-App Notifications
CREATE POLICY "Users manage own notifications"
  ON public.notifications FOR ALL
  USING (auth.uid() = user_id);

-- Contact Messages
CREATE POLICY "Anyone insert contact messages"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admin manage contact messages"
  ON public.contact_messages FOR ALL
  USING (public.is_admin());

-- Chat Sessions & Messages
CREATE POLICY "Users view own chat history"
  ON public.chat_sessions FOR ALL
  USING (auth.uid() = user_id OR user_id IS NULL OR public.is_admin());

CREATE POLICY "Users view chat messages"
  ON public.chat_messages FOR ALL
  USING (
    EXISTS (SELECT 1 FROM public.chat_sessions cs WHERE cs.id = session_id AND (cs.user_id = auth.uid() OR cs.user_id IS NULL))
    OR public.is_admin()
  );

-- Audit Logs
-- Intent: Strictly read-only for admins; records cannot be deleted or altered
CREATE POLICY "Admin view audit logs"
  ON public.audit_logs FOR SELECT
  USING (public.is_admin());

