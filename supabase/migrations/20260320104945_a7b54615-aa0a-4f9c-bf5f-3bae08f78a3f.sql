-- Table for custom haptic categories (tabs)
CREATE TABLE public.custom_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  label text NOT NULL,
  description text DEFAULT '',
  icon text DEFAULT 'Zap',
  gradient text DEFAULT 'gradient-primary',
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  created_by uuid DEFAULT NULL
);

ALTER TABLE public.custom_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read categories" ON public.custom_categories
  FOR SELECT TO authenticated, anon USING (true);

CREATE POLICY "Anyone can manage categories" ON public.custom_categories
  FOR ALL TO authenticated, anon USING (true) WITH CHECK (true);

-- Table for custom haptic presets
CREATE TABLE public.custom_presets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES public.custom_categories(id) ON DELETE CASCADE NOT NULL,
  type text UNIQUE NOT NULL,
  label text NOT NULL,
  description text DEFAULT '',
  pattern integer[] NOT NULL DEFAULT '{}',
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  created_by uuid DEFAULT NULL
);

ALTER TABLE public.custom_presets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read presets" ON public.custom_presets
  FOR SELECT TO authenticated, anon USING (true);

CREATE POLICY "Anyone can manage presets" ON public.custom_presets
  FOR ALL TO authenticated, anon USING (true) WITH CHECK (true);
