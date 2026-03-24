CREATE TABLE IF NOT EXISTS public.ai_chat_threads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  title TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ai_chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id UUID NOT NULL REFERENCES public.ai_chat_threads(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  pattern_payload JSONB,
  action_payload JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT ai_chat_messages_role_check CHECK (role IN ('user', 'assistant'))
);

CREATE INDEX IF NOT EXISTS idx_ai_chat_threads_user_updated_at
  ON public.ai_chat_threads(user_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_ai_chat_messages_thread_created_at
  ON public.ai_chat_messages(thread_id, created_at ASC);

ALTER TABLE public.ai_chat_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_chat_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own chat threads" ON public.ai_chat_threads;
CREATE POLICY "Users can read own chat threads"
ON public.ai_chat_threads
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own chat threads" ON public.ai_chat_threads;
CREATE POLICY "Users can create own chat threads"
ON public.ai_chat_threads
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own chat threads" ON public.ai_chat_threads;
CREATE POLICY "Users can update own chat threads"
ON public.ai_chat_threads
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own chat threads" ON public.ai_chat_threads;
CREATE POLICY "Users can delete own chat threads"
ON public.ai_chat_threads
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can read own chat messages" ON public.ai_chat_messages;
CREATE POLICY "Users can read own chat messages"
ON public.ai_chat_messages
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own chat messages" ON public.ai_chat_messages;
CREATE POLICY "Users can create own chat messages"
ON public.ai_chat_messages
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own chat messages" ON public.ai_chat_messages;
CREATE POLICY "Users can delete own chat messages"
ON public.ai_chat_messages
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.touch_ai_chat_thread_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  UPDATE public.ai_chat_threads
  SET updated_at = now()
  WHERE id = NEW.thread_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS touch_ai_chat_thread_updated_at ON public.ai_chat_messages;
CREATE TRIGGER touch_ai_chat_thread_updated_at
AFTER INSERT ON public.ai_chat_messages
FOR EACH ROW
EXECUTE FUNCTION public.touch_ai_chat_thread_updated_at();