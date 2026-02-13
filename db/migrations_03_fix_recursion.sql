-- FIX: Infinite recursion in profiles policy
-- The previous policy tried to query 'profiles' while checking permission to query 'profiles'.
-- We fix this by moving the lookup into a "SECURITY DEFINER" function which bypasses RLS.

-- 1. Drop the recursive policy
DROP POLICY IF EXISTS "Group members can view other members in same group" ON public.profiles;

-- 2. Create helper function to get current user's group ID safely
CREATE OR REPLACE FUNCTION get_my_group_id()
RETURNS uuid
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT group_id FROM profiles WHERE id = auth.uid();
$$;

-- 3. Re-create the policy using the safe function
CREATE POLICY "Group members can view other members in same group"
  ON public.profiles
  FOR SELECT
  USING (
    group_id = get_my_group_id()
  );
