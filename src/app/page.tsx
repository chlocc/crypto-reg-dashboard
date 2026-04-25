'use client';

import { useEffect, useState, useMemo } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Tweet, TopicTag } from '@/lib/types';
import { SortOption } from '@/lib/constants';
import { Header } from '@/components/Header';
import { FilterBar } from '@/components/FilterBar';
import { TweetCard } from '@/components/TweetCard';
import { EmptyState } from '@/components/EmptyState';

export default function Home() {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState<TopicTag | 'all'>('all');
  const [selectedSignal, setSelectedSignal] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('latest');

  // Fetch tweets from Supabase
  useEffect(() => {
    async function fetchTweets() {
      setLoading(true);
      const { data, error } = await supabase
        .from('tweets')
        .select('*')
        .order('posted_at', { ascending: false })
        .limit(200);

      if (error) {
        console.error('Error fetching tweets:', error);
      } else {
        setTweets((data as Tweet[]) || []);
      }
      setLoading(false);
    }

    fetchTweets();

    // Set up realtime subscription for new tweets
    const channel = supabase
      .channel('tweets-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'tweets' },
        (payload) => {
          setTweets((prev) => [payload.new as Tweet, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Filter and sort tweets
  const filteredTweets = useMemo(() => {
    let result = [...tweets];

    // Filter by topic
    if (selectedTopic !== 'all') {
      result = result.filter((t) => t.topic === selectedTopic);
    }

    // Filter by signal rating (show this level and above)
    if (selectedSignal !== 'all') {
      result = result.filter((t) => t.signal_rating >= selectedSignal);
    }

    // Sort
    if (sortBy === 'signal') {
      result.sort((a, b) => b.signal_rating - a.signal_rating);
    } else {
      result.sort(
        (a, b) =>
          new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
      );
    }

    return result;
  }, [tweets, selectedTopic, selectedSignal, sortBy]);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />

      <main className="mx-auto max-w-3xl">
        <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <FilterBar
            selectedTopic={selectedTopic}
            onTopicChange={setSelectedTopic}
            selectedSignal={selectedSignal}
            onSignalChange={setSelectedSignal}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalCount={filteredTweets.length}
          />

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
            </div>
          ) : filteredTweets.length === 0 ? (
            <EmptyState
              filtered={selectedTopic !== 'all' || selectedSignal !== 'all'}
            />
          ) : (
            <div>
              {filteredTweets.map((tweet, i) => (
                <TweetCard key={tweet.id} tweet={tweet} index={i} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="py-6 text-center text-xs text-gray-400">
          Monitoring 66 accounts · Powered by Claude AI
        </p>
      </main>
    </div>
  );
}
