REVOKE ALL ON public.quote_requests FROM anon, authenticated;
GRANT ALL ON public.quote_requests TO service_role;