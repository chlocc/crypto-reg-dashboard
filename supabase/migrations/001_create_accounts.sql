CREATE TYPE account_category AS ENUM (
  'regulator',
  'legislator',
  'lawyer',
  'policy_org',
  'journalist',
  'academic',
  'other'
);

CREATE TABLE accounts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  handle TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category account_category NOT NULL DEFAULT 'other',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_accounts_handle ON accounts (handle);
CREATE INDEX idx_accounts_active ON accounts (active);

ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read" ON accounts FOR SELECT USING (true);
