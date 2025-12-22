"use client";

import { RequestFilter } from "@/lib/types";

interface RequestLogHeaderProps {
  totalCount: number;
  filter: RequestFilter;
  onFilterChange: (filter: RequestFilter) => void;
}

export function RequestLogHeader({
  totalCount,
  filter,
  onFilterChange,
}: RequestLogHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        Recent Requests ({totalCount})
      </h2>

      <div className="inline-flex rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
        <button
          onClick={() => onFilterChange("all")}
          className={`px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
            filter === "all"
              ? "bg-blue-600 text-white"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
          }`}
        >
          All
        </button>
        <button
          onClick={() => onFilterChange("success")}
          className={`px-3 py-1 text-xs font-medium transition-all cursor-pointer border-x border-zinc-300 dark:border-zinc-700 ${
            filter === "success"
              ? "bg-green-600 text-white"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
          }`}
        >
          Success
        </button>
        <button
          onClick={() => onFilterChange("failure")}
          className={`px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
            filter === "failure"
              ? "bg-red-600 text-white"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
          }`}
        >
          Failures
        </button>
      </div>
    </div>
  );
}