-- Add source metadata and uniqueness so the full built-in library can be mirrored into editable DB rows
ALTER TABLE public.custom_categories
ADD COLUMN IF NOT EXISTS source_slug text,
ADD COLUMN IF NOT EXISTS is_system boolean NOT NULL DEFAULT false;

ALTER TABLE public.custom_presets
ADD COLUMN IF NOT EXISTS source_type text,
ADD COLUMN IF NOT EXISTS is_system boolean NOT NULL DEFAULT false;

CREATE UNIQUE INDEX IF NOT EXISTS custom_categories_slug_unique_idx
ON public.custom_categories (slug);

CREATE UNIQUE INDEX IF NOT EXISTS custom_categories_source_slug_unique_idx
ON public.custom_categories (source_slug)
WHERE source_slug IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS custom_presets_type_unique_idx
ON public.custom_presets (type);

CREATE UNIQUE INDEX IF NOT EXISTS custom_presets_source_type_unique_idx
ON public.custom_presets (source_type)
WHERE source_type IS NOT NULL;