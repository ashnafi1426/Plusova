interface ResultBadgeItem {
  id?: string;
  label: string;
  value: string;
}

interface ResultsBadgesProps {
  results: ResultBadgeItem[];
}

export function ResultsBadges({ results }: ResultsBadgesProps) {
  if (results.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {results.map((item, idx) => (
        <div
          key={item.id ?? `${item.label}-${idx}`}
          className="rounded-card border border-ink-200 bg-ink-50 p-5"
        >
          <p className="text-h2 font-extrabold text-ink-900">{item.value}</p>
          <p className="mt-1 text-small font-medium text-ink-700">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
