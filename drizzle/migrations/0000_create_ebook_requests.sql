CREATE TABLE public.ebook_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.ebook_requests TO service_role;
ALTER TABLE public.ebook_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server manages ebook requests" ON public.ebook_requests FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE INDEX ebook_requests_email_created_at_idx ON public.ebook_requests (email, created_at DESC);