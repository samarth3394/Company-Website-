CREATE TABLE IF NOT EXISTS contact_messages (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name   varchar(100)  NOT NULL,
  work_email  varchar(254)  NOT NULL,
  company     varchar(150),
  service     varchar(60)   NOT NULL,
  description varchar(4000) NOT NULL,
  created_at  timestamptz   NOT NULL DEFAULT now()
);
-- Supabase: block public API access. The backend's direct owner connection is unaffected.
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
