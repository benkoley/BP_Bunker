-- Add arc_raiders_name column to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS arc_raiders_name text;
