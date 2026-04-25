import { TOPIC_CONFIG } from '@/lib/constants';
import { TopicTag } from '@/lib/types';

export function TopicPill({ topic }: { topic: TopicTag }) {
  const config = TOPIC_CONFIG[topic] || TOPIC_CONFIG.other;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${config.bg} ${config.color}`}
    >
      {config.label}
    </span>
  );
}
