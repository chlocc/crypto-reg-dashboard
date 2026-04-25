import { SIGNAL_CONFIG } from '@/lib/constants';

export function SignalBadge({ rating }: { rating: number }) {
  const config = SIGNAL_CONFIG[rating] || SIGNAL_CONFIG[1];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${config.bg} ${config.color}`}
    >
      {rating} · {config.label}
    </span>
  );
}
