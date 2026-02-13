-- FIX: Missing INSERT policy for profiles
-- 'upsert' operations require INSERT permission even if the row exists and is just being updated.
-- We add a policy allowing users to insert a row where the ID matches their own auth UID.

CREATE POLICY "Users can insert self"
  ON public.profiles
  FOR INSERT
  WITH CHECK (
    auth.uid() = id
  );
