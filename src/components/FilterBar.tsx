'use client';

import { TOPIC_CONFIG, SORT_OPTIONS } from '@/lib/constants';
import { TopicTag } from '@/lib/types';
import type { SortOption } from '@/lib/constants';

interface FilterBarProps {
  selectedTopic: TopicTag | 'all';
  onTopicChange: (topic: TopicTag | 'all') => void;
  selectedSignal: number | 'all';
  onSignalChange: (signal: number | 'all') => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalCount: number;
}

export function FilterBar({
  selectedTopic,
  onTopicChange,
  selectedSignal,
  onSignalChange,
  sortBy,
  onSortChange,
  totalCount,
}: FilterBarProps) {
  return (
    <div className="border-b border-gray-200 bg-white px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        {/* Topic filter */}
        <select
          value={selectedTopic}
          onChange={(e) => onTopicChange(e.target.value as TopicTag | 'all')}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 focus:border-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-300"
        >
          <option value="all">All Topics</option>
          {Object.entries(TOPIC_CONFIG).map(([key, val]) => (
            <option key={key} value={key}>
              {val.label}
            </option>
          ))}
        </select>

        {/* Signal filter */}
        <select
          value={selectedSignal}
          onChange={(e) => {
            const val = e.target.value;
            onSignalChange(val === 'all' ? 'all' : Number(val));
          }}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 focus:border-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-300"
        >
          <option value="all">All Signals</option>
          <option value="5">5 · Critical</option>
          <option value="4">4 · High</option>
          <option value="3">3 · Medium</option>
          <option value="2">2 · Low</option>
          <option value="1">1 · Noise</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 focus:border-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-300"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Count */}
        <span className="ml-auto text-xs text-gray-400">
          {totalCount} tweet{totalCount !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  );
}
