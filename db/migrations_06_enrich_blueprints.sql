-- 6. Enrich Blueprints Table
-- Adding columns to store detailed stats, recipe, and lore.

ALTER TABLE public.blueprints
ADD COLUMN IF NOT EXISTS item_type text,
ADD COLUMN IF NOT EXISTS recipe_materials jsonb DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS drop_location text,
ADD COLUMN IF NOT EXISTS description text;
