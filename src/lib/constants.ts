import { TopicTag } from './types';

export const TOPIC_CONFIG: Record<TopicTag, { label: string; color: string; bg: string }> = {
  stablecoin_genius: {
    label: 'Stablecoin / GENIUS Act',
    color: 'text-blue-700',
    bg: 'bg-blue-50 border-blue-200',
  },
  market_structure_fit21: {
    label: 'Market Structure / FIT21',
    color: 'text-purple-700',
    bg: 'bg-purple-50 border-purple-200',
  },
  defi_regs: {
    label: 'DeFi Regulations',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50 border-emerald-200',
  },
  digital_asset_vaults: {
    label: 'Digital Asset Vaults',
    color: 'text-amber-700',
    bg: 'bg-amber-50 border-amber-200',
  },
  other: {
    label: 'Other',
    color: 'text-gray-600',
    bg: 'bg-gray-50 border-gray-200',
  },
};

export const SIGNAL_CONFIG: Record<number, { label: string; color: string; bg: string }> = {
  5: { label: 'Critical', color: 'text-red-700', bg: 'bg-red-50 border-red-300' },
  4: { label: 'High', color: 'text-orange-700', bg: 'bg-orange-50 border-orange-300' },
  3: { label: 'Medium', color: 'text-yellow-700', bg: 'bg-yellow-50 border-yellow-300' },
  2: { label: 'Low', color: 'text-sky-700', bg: 'bg-sky-50 border-sky-300' },
  1: { label: 'Noise', color: 'text-gray-500', bg: 'bg-gray-50 border-gray-200' },
};

export const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest' },
  { value: 'signal', label: 'Highest Signal' },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]['value'];
