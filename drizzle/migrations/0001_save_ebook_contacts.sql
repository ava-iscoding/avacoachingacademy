CREATE TABLE public.contacts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 email text NOT NULL UNIQUE,
 source text NOT NULL DEFAULT 'what-is-freedom',
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contacts TO service_role;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server manages contacts" ON public.contacts FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE FUNCTION public.save_ebook_request(p_email text) RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
BEGIN
 PERFORM pg_advisory_xact_lock(hashtext(p_email));
 INSERT INTO public.contacts(email) VALUES (p_email) ON CONFLICT (email) DO NOTHING;
 IF NOT EXISTS (SELECT 1 FROM public.ebook_requests WHERE email = p_email AND created_at > now() - interval '1 minute') THEN
  INSERT INTO public.ebook_requests(email) VALUES (p_email);
 END IF;
END;
$$;
REVOKE ALL ON FUNCTION public.save_ebook_request(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_ebook_request(text) TO service_role;