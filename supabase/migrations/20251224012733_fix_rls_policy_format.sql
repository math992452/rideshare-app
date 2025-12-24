/*
  # Fix RLS Policy Format for Supabase Scanner

  This migration ensures all RLS policies use the exact format recommended by Supabase docs.
  The scanner requires `(select auth.uid())` without the AS clause.

  ## Changes
  - Recreate all RLS policies with exact `(select auth.uid())` format
  - Ensure foreign key index exists on favorite_drivers
*/

-- Ensure the foreign key index exists
CREATE INDEX IF NOT EXISTS idx_favorite_drivers_driver_id ON public.favorite_drivers(driver_id);

-- ============================================================================
-- USERS TABLE
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update own profile" ON public.users;

CREATE POLICY "Users can read own profile"
  ON public.users
  FOR SELECT
  TO authenticated
  USING (id = (select auth.uid()));

CREATE POLICY "Users can update own profile"
  ON public.users
  FOR UPDATE
  TO authenticated
  USING (id = (select auth.uid()))
  WITH CHECK (id = (select auth.uid()));

-- ============================================================================
-- DRIVERS TABLE
-- ============================================================================

DROP POLICY IF EXISTS "Authenticated users can read driver profiles" ON public.drivers;
DROP POLICY IF EXISTS "Drivers can manage own profile" ON public.drivers;
DROP POLICY IF EXISTS "Drivers can read own profile" ON public.drivers;
DROP POLICY IF EXISTS "Drivers can read all driver profiles for passenger search" ON public.drivers;
DROP POLICY IF EXISTS "Drivers can update own profile" ON public.drivers;
DROP POLICY IF EXISTS "Drivers can insert own profile" ON public.drivers;

CREATE POLICY "Authenticated users can read driver profiles"
  ON public.drivers
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Drivers can insert own profile"
  ON public.drivers
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Drivers can update own profile"
  ON public.drivers
  FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Drivers can delete own profile"
  ON public.drivers
  FOR DELETE
  TO authenticated
  USING (user_id = (select auth.uid()));

-- ============================================================================
-- ORDERS TABLE
-- ============================================================================

DROP POLICY IF EXISTS "Users can read relevant orders" ON public.orders;
DROP POLICY IF EXISTS "Passengers can create orders" ON public.orders;
DROP POLICY IF EXISTS "Users can update their orders" ON public.orders;
DROP POLICY IF EXISTS "Users can read their own orders" ON public.orders;
DROP POLICY IF EXISTS "Drivers can read pending orders" ON public.orders;

CREATE POLICY "Users can read their own orders"
  ON public.orders
  FOR SELECT
  TO authenticated
  USING (
    passenger_id = (select auth.uid()) 
    OR driver_id = (select auth.uid())
    OR (driver_id IS NULL AND status = 'pending')
  );

CREATE POLICY "Passengers can create orders"
  ON public.orders
  FOR INSERT
  TO authenticated
  WITH CHECK (passenger_id = (select auth.uid()));

CREATE POLICY "Users can update their orders"
  ON public.orders
  FOR UPDATE
  TO authenticated
  USING (
    passenger_id = (select auth.uid()) 
    OR driver_id = (select auth.uid())
  )
  WITH CHECK (
    passenger_id = (select auth.uid()) 
    OR driver_id = (select auth.uid())
  );

-- ============================================================================
-- PAYMENTS TABLE
-- ============================================================================

DROP POLICY IF EXISTS "Users can read their payment records" ON public.payments;
DROP POLICY IF EXISTS "Users can create payments for their orders" ON public.payments;

CREATE POLICY "Users can read their payment records"
  ON public.payments
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.orders 
      WHERE orders.id = payments.order_id 
      AND (orders.passenger_id = (select auth.uid()) OR orders.driver_id = (select auth.uid()))
    )
  );

CREATE POLICY "Users can create payments for their orders"
  ON public.payments
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.orders 
      WHERE orders.id = payments.order_id 
      AND orders.passenger_id = (select auth.uid())
    )
  );

-- ============================================================================
-- FAVORITE_DRIVERS TABLE
-- ============================================================================

DROP POLICY IF EXISTS "Passengers can read own favorites" ON public.favorite_drivers;
DROP POLICY IF EXISTS "Passengers can add favorites" ON public.favorite_drivers;
DROP POLICY IF EXISTS "Passengers can delete favorites" ON public.favorite_drivers;
DROP POLICY IF EXISTS "Passengers can manage own favorites" ON public.favorite_drivers;

CREATE POLICY "Passengers can read own favorites"
  ON public.favorite_drivers
  FOR SELECT
  TO authenticated
  USING (passenger_id = (select auth.uid()));

CREATE POLICY "Passengers can add favorites"
  ON public.favorite_drivers
  FOR INSERT
  TO authenticated
  WITH CHECK (passenger_id = (select auth.uid()));

CREATE POLICY "Passengers can delete favorites"
  ON public.favorite_drivers
  FOR DELETE
  TO authenticated
  USING (passenger_id = (select auth.uid()));
