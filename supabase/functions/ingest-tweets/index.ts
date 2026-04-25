// Supabase Edge Function: ingest-tweets
// Receives Apify webhook → fetches dataset → analyzes with Claude → stores in Supabase
// Runs on Deno runtime (no npm packages — use fetch() directly)

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// --- Config from environment variables ---
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ANTHROPIC_API_KEY = Deno.env.get("ANTHROPIC_API_KEY")!;
const APIFY_API_TOKEN = Deno.env.get("APIFY_API_TOKEN")!;
const WEBHOOK_SECRET = Deno.env.get("WEBHOOK_SECRET") || "changeme";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// --- Types ---
interface ApifyTweet {
  id?: string;
  tweetId?: string;
  full_text?: string;
  text?: string;
  url?: string;
  tweetUrl?: string;
  user?: { screen_name?: string; name?: string };
  author?: { userName?: string; name?: string };
  screen_name?: string;
  username?: string;
  name?: string;
  createdAt?: string;
  created_at?: string;
  [key: string]: unknown;
}

interface ClaudeAnalysis {
  signal_rating: number;
  topic: string;
  analysis: string;
}

// --- Helper: Extract tweet data from various Apify scraper formats ---
function normalizeTweet(raw: ApifyTweet) {
  const tweetId = raw.tweetId || raw.id || "";
  const content = raw.full_text || raw.text || "";
  const authorHandle =
    raw.user?.screen_name ||
    raw.author?.userName ||
    raw.screen_name ||
    raw.username ||
    "";
  const authorName =
    raw.user?.name || raw.author?.name || raw.name || authorHandle;
  const tweetUrl =
    raw.url ||
    raw.tweetUrl ||
    `https://twitter.com/${authorHandle}/status/${tweetId}`;
  const postedAt = raw.createdAt || raw.created_at || new Date().toISOString();

  return {
    tweet_id: String(tweetId),
    content,
    author_handle: authorHandle.replace("@", ""),
    author_name: authorName,
    tweet_url: tweetUrl,
    posted_at: postedAt,
    scraped_at: new Date().toISOString(),
    raw_data: raw,
  };
}

// --- Helper: Call Claude API to analyze a tweet ---
async function analyzeTweet(
  content: string,
  authorHandle: string
): Promise<ClaudeAnalysis> {
  const prompt = `You are a crypto legal/regulatory analyst. Analyze this tweet and return JSON only.

Tweet by @${authorHandle}:
"${content}"

Return ONLY valid JSON with these fields:
{
  "signal_rating": <1-5 integer, where 5=critical regulatory action/breaking news, 4=high importance policy development, 3=medium noteworthy commentary, 2=low general discussion, 1=noise/irrelevant>,
  "topic": <one of: "stablecoin_genius", "market_structure_fit21", "defi_regs", "digital_asset_vaults", "other">,
  "analysis": "<one sentence summary of regulatory significance>"
}

Topic guide:
- stablecoin_genius: GENIUS Act, stablecoin legislation, payment stablecoin regulation
- market_structure_fit21: FIT21, market structure bills, SEC/CFTC jurisdiction
- defi_regs: DeFi regulation, DEX rules, lending protocols, smart contract compliance
- digital_asset_vaults: custody, digital asset safekeeping, vault regulations
- other: anything else

Return ONLY the JSON object, no markdown, no explanation.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-5-haiku-20241022",
        max_tokens: 256,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Claude API error:", response.status, errText);
      return { signal_rating: 1, topic: "other", analysis: "Analysis failed" };
    }

    const data = await response.json();
    const text = data.content?.[0]?.text || "";

    // Parse JSON from response (handle possible markdown wrapping)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("Could not parse Claude response:", text);
      return { signal_rating: 1, topic: "other", analysis: "Parse error" };
    }

    const parsed = JSON.parse(jsonMatch[0]) as ClaudeAnalysis;

    // Validate and clamp values
    parsed.signal_rating = Math.max(1, Math.min(5, Math.round(parsed.signal_rating || 1)));
    const validTopics = [
      "stablecoin_genius",
      "market_structure_fit21",
      "defi_regs",
      "digital_asset_vaults",
      "other",
    ];
    if (!validTopics.includes(parsed.topic)) parsed.topic = "other";
    if (!parsed.analysis) parsed.analysis = "No analysis available";

    return parsed;
  } catch (err) {
    console.error("Claude analysis error:", err);
    return { signal_rating: 1, topic: "other", analysis: "Analysis error" };
  }
}

// --- Main handler ---
Deno.serve(async (req: Request) => {
  // Only accept POST
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Verify webhook secret from URL params
  const url = new URL(req.url);
  const secret = url.searchParams.get("secret");
  if (secret !== WEBHOOK_SECRET) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const body = await req.json();
    console.log("Webhook received. Keys:", Object.keys(body));

    // --- Step 1: Get dataset ID from Apify webhook ---
    const datasetId =
      body?.resource?.defaultDatasetId || body?.defaultDatasetId;

    if (!datasetId) {
      console.error("No datasetId found in webhook body:", JSON.stringify(body).slice(0, 500));
      return new Response(
        JSON.stringify({ error: "No datasetId in webhook body" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    console.log("Dataset ID:", datasetId);

    // --- Step 2: Fetch dataset items from Apify ---
    const datasetUrl = `https://api.apify.com/v2/datasets/${datasetId}/items?token=${APIFY_API_TOKEN}&format=json&limit=100`;
    const datasetResponse = await fetch(datasetUrl);

    if (!datasetResponse.ok) {
      const errText = await datasetResponse.text();
      console.error("Apify dataset fetch error:", datasetResponse.status, errText);
      return new Response(
        JSON.stringify({ error: "Failed to fetch dataset from Apify" }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const rawTweets: ApifyTweet[] = await datasetResponse.json();
    console.log(`Fetched ${rawTweets.length} tweets from dataset`);

    if (rawTweets.length === 0) {
      return new Response(
        JSON.stringify({ message: "No tweets in dataset", processed: 0 }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    // --- Step 3: Normalize and deduplicate ---
    const normalized = rawTweets
      .map(normalizeTweet)
      .filter((t) => t.tweet_id && t.content);

    // Check which tweet_ids already exist
    const tweetIds = normalized.map((t) => t.tweet_id);
    const { data: existing } = await supabase
      .from("tweets")
      .select("tweet_id")
      .in("tweet_id", tweetIds);

    const existingIds = new Set((existing || []).map((e: { tweet_id: string }) => e.tweet_id));
    const newTweets = normalized.filter((t) => !existingIds.has(t.tweet_id));

    console.log(
      `${normalized.length} normalized, ${existingIds.size} already exist, ${newTweets.length} new`
    );

    if (newTweets.length === 0) {
      return new Response(
        JSON.stringify({ message: "All tweets already processed", processed: 0 }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    // --- Step 4: Analyze each tweet with Claude and insert ---
    let processed = 0;
    let errors = 0;

    // Process in batches of 5 to avoid rate limits
    for (let i = 0; i < newTweets.length; i += 5) {
      const batch = newTweets.slice(i, i + 5);

      const results = await Promise.all(
        batch.map(async (tweet) => {
          try {
            const analysis = await analyzeTweet(
              tweet.content,
              tweet.author_handle
            );

            const { error: insertError } = await supabase.from("tweets").insert({
              tweet_id: tweet.tweet_id,
              author_handle: tweet.author_handle,
              author_name: tweet.author_name,
              content: tweet.content,
              tweet_url: tweet.tweet_url,
              posted_at: tweet.posted_at,
              scraped_at: tweet.scraped_at,
              signal_rating: analysis.signal_rating,
              analysis: analysis.analysis,
              topic: analysis.topic,
              raw_data: tweet.raw_data,
            });

            if (insertError) {
              console.error("Insert error for", tweet.tweet_id, insertError);
              return false;
            }
            return true;
          } catch (err) {
            console.error("Processing error for", tweet.tweet_id, err);
            return false;
          }
        })
      );

      processed += results.filter(Boolean).length;
      errors += results.filter((r) => !r).length;

      // Small delay between batches to be nice to Claude API
      if (i + 5 < newTweets.length) {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }

    console.log(`Done. Processed: ${processed}, Errors: ${errors}`);

    return new Response(
      JSON.stringify({
        message: "Ingestion complete",
        total_fetched: rawTweets.length,
        new_tweets: newTweets.length,
        processed,
        errors,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Webhook handler error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error", details: String(err) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});
