interface FactListProps {
  facts: { label: string; value: string | number }[];
}

/** Short facts such as "Prep 10 min", in one row. Thin lines separate them when there is room */
export default function FactList({ facts }: FactListProps) {
  return (
    <dl className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-0 sm:divide-x divide-line">
      {facts.map(({ label, value }) => (
        <div key={label} className="sm:px-6 sm:first:pl-0">
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="text-lg font-semibold whitespace-nowrap">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
