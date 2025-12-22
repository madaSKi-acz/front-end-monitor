"use client";

import { METRICS, MetricKey } from "@/lib/metrics";

interface MetricSelectorProps {
  value: MetricKey;
  onChange: (metric: MetricKey) => void;
}

export function MetricSelector({
  value,
  onChange,
}: MetricSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(METRICS).map(([key, meta]) => (
        <button
          key={key}
          onClick={() => onChange(key as MetricKey)}
          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition
            ${
              value === key
                ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            }`}
        >
          {meta.label}
        </button>
      ))}
    </div>
  );
}
