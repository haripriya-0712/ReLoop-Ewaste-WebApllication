-- ReLoop E-Waste Circular Platform
-- Seed Data: supabase/seed.sql
-- Note: Every demo record carries is_demo = true (Section 8 & 12 of spec)

-- 1. Device Categories
INSERT INTO public.categories (id, name, slug, description, icon_name, is_active)
VALUES
  ('c0000000-0000-0000-0000-000000000001', 'Laptops & Notebooks', 'laptops', 'Enterprise laptops, ultrabooks, MacBooks, and mobile workstations', 'laptop', true),
  ('c0000000-0000-0000-0000-000000000002', 'Smartphones & Tablets', 'smartphones', 'Handheld mobile devices, iPads, and Android tablets', 'smartphone', true),
  ('c0000000-0000-0000-0000-000000000003', 'Desktops & Workstations', 'desktops', 'Tower PCs, all-in-ones, mini desktops, and server chassis', 'monitor', true),
  ('c0000000-0000-0000-0000-000000000004', 'Audio & Peripherals', 'accessories', 'Headphones, monitors, docking stations, and mechanical keyboards', 'headphones', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Certified Recycling Partners
INSERT INTO public.recycling_partners (id, partner_name, contact_person, contact_email, contact_phone, certifications, accepted_materials, facility_address, is_active)
VALUES
  ('r0000000-0000-0000-0000-000000000001', 'GreenEarth Metals & Smelting', 'Anand Vernekar', 'compliance@greenearth-smelters.in', '+91 80 2839 4410', ARRAY['R2v3 Certified', 'e-Stewards', 'ISO 14001:2015'], ARRAY['Shredded PCBs', 'Lithium-Ion Batteries', 'CRT Glass', 'Capacitors'], 'Plot 14, Peenya Industrial Area, Bengaluru, KA 560058', true),
  ('r0000000-0000-0000-0000-000000000002', 'EcoPolymer Material Recovery', 'Sunita Rao', 'operations@ecopolymer.in', '+91 80 4120 8899', ARRAY['ISO 9001', 'CPCB Authorized Recycler'], ARRAY['ABS Plastic Casings', 'Cable Strippings', 'Polycarbonate Panels'], 'Site 82, Jigani Industrial Estate, Anekal, KA 560105', true)
ON CONFLICT (id) DO NOTHING;

-- 3. Technicians
INSERT INTO public.technicians (id, full_name, specialization, certifications, is_active)
VALUES
  ('t0000000-0000-0000-0000-000000000001', 'Imran Siddiqui', 'ThinkPad & Enterprise Laptops', ARRAY['CompTIA A+', 'Lenovo Certified Hardware Technician'], true),
  ('t0000000-0000-0000-0000-000000000002', 'Pooja Nair', 'Logic Board Micro-Soldering & Displays', ARRAY['Apple Certified Mac Technician (ACMT)', 'IPC-7711/7721'], true)
ON CONFLICT (id) DO NOTHING;

-- 4. Refurbished Store Products (Section 5.2)
-- Product 1: Grade A ThinkPad T490
INSERT INTO public.refurbished_products (
  id, title, slug, brand, model, condition_grade, specs, refurbishment_history, original_price, selling_price, warranty_months, inventory_count, is_published, is_demo
) VALUES (
  'p0000000-0000-0000-0000-000000000001',
  'Lenovo ThinkPad T490 (14" FHD / Core i5 8th Gen / 16GB / 512GB NVMe)',
  'lenovo-thinkpad-t490-i5-16gb',
  'Lenovo',
  'ThinkPad T490',
  'A',
  '{"cpu": "Intel Core i5-8365U (4C/8T)", "ram": "16GB DDR4", "storage": "512GB NVMe SSD", "display": "14-inch FHD IPS (1920x1080) Matte", "battery": "57Wh Internal (100% Health)"}'::jsonb,
  'Received with worn trackpad and degraded 45Wh battery. Installed new OEM dual-battery assembly (100% capacity). Replaced trackpad with glass surface unit. Applied Arctic MX-4 thermal interface material. Ran 12-hour MemTest86 and CPU burn-in with zero thermal throttling.',
  82000.00,
  24999.00,
  12,
  3,
  true,
  true
),
-- Product 2: Grade B Dell Latitude 5400
(
  'p0000000-0000-0000-0000-000000000002',
  'Dell Latitude 5400 Business Notebook (14" / Core i5 / 8GB / 256GB SSD)',
  'dell-latitude-5400-i5-8gb',
  'Dell',
  'Latitude 5400',
  'B',
  '{"cpu": "Intel Core i5-8265U", "ram": "8GB DDR4 (Expandable)", "storage": "256GB M.2 PCIe SSD", "display": "14-inch HD Anti-Glare", "battery": "68Wh (92% Health)"}'::jsonb,
  'Ultrasonic clean of cooling fan assembly. Cleaned thermal fins. Replaced missing Rubber feet and bottom chassis screws with OEM parts. Clean Windows 11 Pro installation with verified digital license.',
  68000.00,
  18500.00,
  6,
  5,
  true,
  true
),
-- Product 3: Grade A Apple iPad 8th Gen
(
  'p0000000-0000-0000-0000-000000000003',
  'Apple iPad (8th Gen 10.2" Space Grey / 32GB Wi-Fi)',
  'apple-ipad-8th-gen-32gb',
  'Apple',
  'iPad 8th Gen',
  'A',
  '{"chip": "A12 Bionic Chip", "storage": "32GB", "display": "10.2-inch Retina Display", "camera": "8MP Wide Back Camera", "battery": "96% Battery Health (Original OEM)"}'::jsonb,
  'Inspected digitizer and touch matrix. Passed 100% touch coverage grid test. Cleaned Lightning port connector pins. Digitally sanitized and restored to iPadOS 17 factory state.',
  31900.00,
  15499.00,
  6,
  2,
  true,
  true
)
ON CONFLICT (id) DO NOTHING;

-- 5. Wholesale Bulk Lots (Vendor Portal - Section 7.4)
INSERT INTO public.bulk_lots (
  id, lot_number, title, slug, total_units, available_units, min_purchase_qty, bulk_price, condition_summary, salvageable_components, is_published, is_demo
) VALUES (
  'b0000000-0000-0000-0000-000000000001',
  'LOT-2026-08',
  'Bulk Laptop Motherboard & Display Lot (15 Mixed Units)',
  'bulk-laptop-lot-15-units',
  15,
  15,
  1,
  38000.00,
  'Damaged casing or broken hinges deemed uneconomical for consumer refurbishment. Tested at diagnostic intake bench: 12 motherboards power on to BIOS; 9 FHD LCD panels intact without cracks.',
  ARRAY['12x Intel Core i5/i7 Logic Boards', '9x 14" FHD Matte LCD Panels', '15x Intel AC-WiFi Mini-PCIe Cards', '14x Keyboard Assemblies', 'Heatsink Copper Pipes'],
  true,
  true
),
(
  'b0000000-0000-0000-0000-000000000002',
  'LOT-2026-09',
  'Mini PC & Desktop Workstation Chassis Lot (8 Units)',
  'desktop-chassis-lot-8-units',
  8,
  8,
  1,
  24500.00,
  'HP ProDesk and Dell OptiPlex Small Form Factor units with failed power supply units. Tested motherboards, socketed Intel 8th/9th Gen CPUs, and DDR4 memory modules intact.',
  ARRAY['8x Intel Socketed CPUs (i5-8500 / i5-9500)', '16x 8GB DDR4 Desktop RAM sticks', '8x SFF Proprietary Motherboards', '8x Front I/O Port Cables'],
  true,
  true
)
ON CONFLICT (id) DO NOTHING;

-- 6. Certified Recycling Manifests (Section 7.5)
INSERT INTO public.recycling_records (
  id, manifest_number, partner_id, material_type, weight_kg, total_units, status, dispatch_date, completion_date, is_demo
) VALUES (
  'm0000000-0000-0000-0000-000000000001',
  'RCY-MAN-2026-041',
  'r0000000-0000-0000-0000-000000000001',
  'High-Grade E-Waste Shred (Printed Circuit Boards & Connectors)',
  420.50,
  180,
  'certified',
  '2026-10-15',
  '2026-10-24',
  true
),
(
  'm0000000-0000-0000-0000-000000000002',
  'RCY-MAN-2026-042',
  'r0000000-0000-0000-0000-000000000001',
  'Lithium-Ion Swollen & Degraded Batteries',
  165.20,
  95,
  'in_transit',
  '2026-11-08',
  null,
  true
)
ON CONFLICT (id) DO NOTHING;

-- 7. Platform Audit Logs (Section 8)
INSERT INTO public.audit_logs (action, table_name, record_id, old_data, new_data)
VALUES
  ('seed_initialized', 'system', 'sys-01', '{"mode": "fresh"}'::jsonb, '{"phase": "Phase 3 Database & RLS", "is_demo": true}'::jsonb),
  ('vendor_verified', 'vendor_profiles', 'demo-user-vendor-002', '{"verification_status": "pending"}'::jsonb, '{"verification_status": "verified", "verified_by": "Dr. Vikram Seth"}'::jsonb),
  ('qc_approved', 'refurbishment_jobs', 'p0000000-0000-0000-0000-000000000001', '{"status": "testing"}'::jsonb, '{"status": "approved", "grade": "A", "technician": "Imran Siddiqui"}'::jsonb);

