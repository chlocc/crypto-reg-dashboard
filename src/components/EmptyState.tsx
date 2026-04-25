export function EmptyState({ filtered }: { filtered?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 text-4xl">📡</div>
      <h3 className="text-sm font-medium text-gray-900">
        {filtered ? 'No tweets match your filters' : 'No tweets yet'}
      </h3>
      <p className="mt-1 text-xs text-gray-500">
        {filtered
          ? 'Try adjusting your topic or signal filters.'
          : 'Tweets will appear here once the scraper runs.'}
      </p>
    </div>
  );
}
