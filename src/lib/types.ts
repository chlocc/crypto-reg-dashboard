export type TopicTag =
  | 'stablecoin_genius'
  | 'market_structure_fit21'
  | 'defi_regs'
  | 'digital_asset_vaults'
  | 'other';

export type AccountCategory =
  | 'regulator'
  | 'legislator'
  | 'lawyer'
  | 'policy_org'
  | 'journalist'
  | 'academic'
  | 'other';

export interface Tweet {
  id: string;
  tweet_id: string;
  author_handle: string;
  author_name: string;
  content: string;
  tweet_url: string;
  posted_at: string;
  scraped_at: string;
  signal_rating: number;
  analysis: string;
  topic: TopicTag;
  created_at: string;
}

export interface Account {
  id: string;
  handle: string;
  name: string;
  category: AccountCategory;
  active: boolean;
  created_at: string;
}
