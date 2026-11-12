-- ReLoop E-Waste Circular Platform
-- Migration: 20261112000001_auth_and_roles.sql
-- Description: Core auth roles, profiles, vendor profiles, staff profiles, and RLS policies

-- 1. Custom Role & Status Enums
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('customer', 'collection_staff', 'vendor', 'admin');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE vendor_verification_status AS ENUM ('pending', 'verified', 'rejected');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. Base Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'customer',
  full_name text NOT NULL,
  phone text,
  avatar_url text,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Index on role for fast permission lookups
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- 3. Vendor Profiles Table (Business registration & verification)
CREATE TABLE IF NOT EXISTS public.vendor_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name text NOT NULL,
  registration_no text NOT NULL, -- GST or Business Registration Number
  business_type text NOT NULL,   -- e.g., Repair Shop, Component Reseller, Electronics Refurbisher
  phone text,
  address text,
  city text,
  state text,
  postal_code text,
  verification_status vendor_verification_status NOT NULL DEFAULT 'pending',
  verification_notes text,
  verified_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  verified_at timestamptz,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_vendor_verification_status ON public.vendor_profiles(verification_status);

-- 4. Collection Staff Profiles Table
CREATE TABLE IF NOT EXISTS public.staff_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  employee_id text NOT NULL UNIQUE,
  zone text,
  vehicle_type text, -- e.g., Van, Cargo Bike, Light Truck
  vehicle_number text,
  is_active boolean NOT NULL DEFAULT true,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Helper Function: is_admin() with SECURITY DEFINER
-- Avoids recursive RLS evaluation when checking admin privileges
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- 6. Helper Function: get_user_role()
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS user_role
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

-- 7. Trigger Function: handle_new_user()
-- Automatically provisions profile and vendor_profile if user metadata indicates vendor
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  assigned_role user_role;
  raw_role text;
BEGIN
  raw_role := new.raw_user_meta_data->>'role';

  -- Only allow 'customer' or 'vendor' self-registration; staff & admin are set by admins
  IF raw_role = 'vendor' THEN
    assigned_role := 'vendor'::user_role;
  ELSE
    assigned_role := 'customer'::user_role;
  END IF;

  -- Insert profile
  INSERT INTO public.profiles (
    id,
    role,
    full_name,
    phone,
    avatar_url,
    is_demo
  ) VALUES (
    new.id,
    assigned_role,
    COALESCE(new.raw_user_meta_data->>'full_name', 'ReLoop User'),
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'avatar_url',
    COALESCE((new.raw_user_meta_data->>'is_demo')::boolean, false)
  );

  -- If vendor, insert initial pending vendor profile
  IF assigned_role = 'vendor' THEN
    INSERT INTO public.vendor_profiles (
      id,
      business_name,
      registration_no,
      business_type,
      phone,
      verification_status,
      is_demo
    ) VALUES (
      new.id,
      COALESCE(new.raw_user_meta_data->>'business_name', 'Pending Business'),
      COALESCE(new.raw_user_meta_data->>'registration_no', 'PENDING-REG'),
      COALESCE(new.raw_user_meta_data->>'business_type', 'Repair Shop'),
      new.raw_user_meta_data->>'phone',
      'pending'::vendor_verification_status,
      COALESCE((new.raw_user_meta_data->>'is_demo')::boolean, false)
    );
  END IF;

  RETURN new;
END;
$$;

-- Trigger to execute on auth.users insert
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 8. Row Level Security (RLS) Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_profiles ENABLE ROW LEVEL SECURITY;

-- Profiles Policies:
-- Users can read their own profile; admins can read all profiles
CREATE POLICY "Users can view own profile or admin view all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

-- Users can update their own name/phone; admins can update all
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (
    -- Non-admins cannot elevate their own role
    (auth.uid() = id AND role = (SELECT role FROM public.profiles WHERE id = auth.uid()))
    OR public.is_admin()
  );

-- Vendor Profiles Policies:
CREATE POLICY "Vendors view own profile or admin view all"
  ON public.vendor_profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Vendors update own profile data"
  ON public.vendor_profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (
    -- Vendors cannot self-approve their verification_status
    (auth.uid() = id AND verification_status = (SELECT verification_status FROM public.vendor_profiles WHERE id = auth.uid()))
    OR public.is_admin()
  );

-- Staff Profiles Policies:
CREATE POLICY "Staff view own profile or admin view all"
  ON public.staff_profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Only admin can manage staff profiles"
  ON public.staff_profiles FOR ALL
  USING (public.is_admin());

