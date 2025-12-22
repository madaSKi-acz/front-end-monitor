"use client";

import { METRICS, ChartMetric } from "@/lib/metrics";

interface MetricSelectorProps {
  value: ChartMetric;
  onChange: (metric: ChartMetric) => void;
}

export function MetricSelector({
  value,
  onChange,
}: MetricSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange("all")}
        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition
          ${
            value === "all"
              ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
              : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 hover:bg-zinc-200 dark:hover:bg-zinc-700"
          }`}
      >
        All
      </button>

      {Object.entries(METRICS).map(([key, meta]) => (
        <button
          key={key}
          onClick={() => onChange(key as ChartMetric)}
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
