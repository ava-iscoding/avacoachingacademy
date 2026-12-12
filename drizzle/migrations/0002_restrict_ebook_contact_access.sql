REVOKE ALL ON TABLE public.contacts, public.ebook_requests FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.contacts, public.ebook_requests TO service_role;