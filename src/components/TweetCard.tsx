import { Tweet } from '@/lib/types';
import { SignalBadge } from './SignalBadge';
import { TopicPill } from './TopicPill';

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function TweetCard({ tweet, index }: { tweet: Tweet; index: number }) {
  return (
    <a
      href={tweet.tweet_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border-b border-gray-100 px-4 py-4 transition-colors hover:bg-gray-50 sm:px-6"
    >
      <div className="flex items-start gap-3">
        {/* Number */}
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-500">
          {index + 1}
        </span>

        {/* Content */}
        <div className="min-w-0 flex-1">
          {/* Author + time row */}
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-gray-900">
              @{tweet.author_handle}
            </span>
            <span className="text-gray-400">·</span>
            <span className="text-gray-400">{timeAgo(tweet.posted_at)}</span>
          </div>

          {/* Tweet text */}
          <p className="mt-1 text-sm leading-relaxed text-gray-700 line-clamp-3">
            {tweet.content}
          </p>

          {/* Analysis */}
          <p className="mt-1.5 text-xs italic text-gray-500">
            {tweet.analysis}
          </p>

          {/* Tags row */}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <SignalBadge rating={tweet.signal_rating} />
            <TopicPill topic={tweet.topic} />
          </div>
        </div>

        {/* External link icon */}
        <svg
          className="mt-1 h-4 w-4 shrink-0 text-gray-300 transition-colors group-hover:text-gray-500"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
          />
        </svg>
      </div>
    </a>
  );
}
