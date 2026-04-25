CREATE TYPE topic_tag AS ENUM (
  'stablecoin_genius',
  'market_structure_fit21',
  'defi_regs',
  'digital_asset_vaults',
  'other'
);

CREATE TABLE tweets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tweet_id TEXT NOT NULL UNIQUE,
  author_handle TEXT NOT NULL,
  author_name TEXT NOT NULL,
  content TEXT NOT NULL,
  tweet_url TEXT NOT NULL,
  posted_at TIMESTAMPTZ NOT NULL,
  scraped_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  signal_rating SMALLINT NOT NULL CHECK (signal_rating BETWEEN 1 AND 5),
  analysis TEXT NOT NULL,
  topic topic_tag NOT NULL DEFAULT 'other',
  raw_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_tweets_posted_at ON tweets (posted_at DESC);
CREATE INDEX idx_tweets_signal ON tweets (signal_rating DESC, posted_at DESC);
CREATE INDEX idx_tweets_topic ON tweets (topic);
CREATE INDEX idx_tweets_tweet_id ON tweets (tweet_id);
CREATE INDEX idx_tweets_author ON tweets (author_handle);

ALTER TABLE tweets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read" ON tweets FOR SELECT USING (true);
