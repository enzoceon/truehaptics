-- AI settings table for custom API keys
CREATE TABLE public.ai_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider TEXT NOT NULL DEFAULT 'default',
    api_key TEXT,
    model TEXT,
    is_active BOOLEAN NOT NULL DEFAULT false,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by UUID
);

ALTER TABLE public.ai_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read and write AI settings"
ON public.ai_settings
FOR ALL
TO anon, authenticated
USING (true)
WITH CHECK (true);

-- Insert default AI provider (active by default)
INSERT INTO public.ai_settings (provider, is_active, model) VALUES
  ('default', true, 'google/gemini-3-flash-preview'),
  ('openai', false, 'gpt-4o'),
  ('anthropic', false, 'claude-sonnet-4-20250514'),
  ('google', false, 'gemini-2.5-pro');
