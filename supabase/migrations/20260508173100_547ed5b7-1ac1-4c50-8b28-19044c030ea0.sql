-- Enable required extensions for cron jobs
CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;

-- Create the heartbeat table
CREATE TABLE IF NOT EXISTS public.x_cron_table (
  id BIGSERIAL PRIMARY KEY,
  ran_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  note TEXT NOT NULL DEFAULT 'keepalive'
);

ALTER TABLE public.x_cron_table ENABLE ROW LEVEL SECURITY;

-- Only admins can read; nobody can write from the client (cron writes via SECURITY DEFINER)
DROP POLICY IF EXISTS "Admins can read x_cron_table" ON public.x_cron_table;
CREATE POLICY "Admins can read x_cron_table"
ON public.x_cron_table
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Heartbeat function that the cron job calls
CREATE OR REPLACE FUNCTION public.x_cron_heartbeat()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.x_cron_table (note) VALUES ('keepalive');
  -- Trim to last 1000 rows so it doesn't grow forever
  DELETE FROM public.x_cron_table
  WHERE id IN (
    SELECT id FROM public.x_cron_table
    ORDER BY id DESC
    OFFSET 1000
  );
END;
$$;

-- Unschedule any existing job with the same name, then schedule fresh
DO $$
DECLARE
  job_id BIGINT;
BEGIN
  SELECT jobid INTO job_id FROM cron.job WHERE jobname = 'x_cron_keepalive';
  IF job_id IS NOT NULL THEN
    PERFORM cron.unschedule(job_id);
  END IF;
END $$;

-- Schedule: run every 6 hours
SELECT cron.schedule(
  'x_cron_keepalive',
  '0 */6 * * *',
  $$ SELECT public.x_cron_heartbeat(); $$
);

-- Seed first row immediately so the table is not empty
SELECT public.x_cron_heartbeat();
