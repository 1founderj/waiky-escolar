CREATE TABLE public.quote_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 responsible_name text NOT NULL,
 institution_name text NOT NULL,
 institution_type text NOT NULL,
 experience_type text NOT NULL,
 destination text NOT NULL,
 participants integer NOT NULL CHECK (participants > 0),
 tentative_date date NOT NULL,
 whatsapp text NOT NULL,
 email text,
 budget text,
 comments text,
 privacy_consent boolean NOT NULL CHECK (privacy_consent = true)
);
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX quote_requests_created_at_idx ON public.quote_requests (created_at DESC);