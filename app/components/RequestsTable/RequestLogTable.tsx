"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";

interface RequestLogEntry {
  timestamp: string;
  method: string;
  path: string;
  status: number;
  duration: number;
}

interface RequestLogTableProps {
  logs: RequestLogEntry[];
}

type FilterType = "all" | "success" | "failure";

export function RequestLogTable({ logs }: RequestLogTableProps) {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredLogs = logs.filter((log) => {
    if (filter === "success") return log.status < 400;
    if (filter === "failure") return log.status >= 400;
    return true;
  });

  return (
    <div className="mt-12">
      {/* Ultra-compact header + filter */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          Recent Requests
        </h2>

        {/* Tiny connected filter group */}
        <div className="inline-flex rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
              filter === "all"
                ? "bg-blue-600 text-white"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("success")}
            className={`px-3 py-1 text-xs font-medium transition-all cursor-pointer border-x border-zinc-300 dark:border-zinc-700 ${
              filter === "success"
                ? "bg-green-600 text-white"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            Success
          </button>

          <button
            onClick={() => setFilter("failure")}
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

      {/* Table - unchanged */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="border-b bg-muted/50 sticky top-0">
              <tr>
                <th className="h-10 px-4 text-left align-middle font-medium">Time</th>
                <th className="h-10 px-4 text-left align-middle font-medium">Method</th>
                <th className="h-10 px-4 text-left align-middle font-medium">Path</th>
                <th className="h-10 px-4 text-left align-middle font-medium">Status</th>
                <th className="h-10 px-4 text-left align-middle font-medium">Duration</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="h-24 text-center text-muted-foreground">
                    {filter === "all"
                      ? "No requests yet"
                      : filter === "success"
                      ? "No successful requests"
                      : "No failed requests"}
                  </td>
                </tr>
              ) : (
                filteredLogs
                  .slice()
                  .reverse()
                  .map((log, i) => (
                    <tr key={i} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </td>
                      <td className="p-4 align-middle">
                        <Badge variant="outline">{log.method}</Badge>
                      </td>
                      <td className="p-4 align-middle font-mono text-xs">
                        {log.path}
                      </td>
                      <td className="p-4 align-middle">
                        <Badge variant={log.status < 400 ? "default" : "destructive"}>
                          {log.status}
                        </Badge>
                      </td>
                      <td className="p-4 align-middle text-xs text-muted-foreground">
                        {typeof log.duration === "number" && !isNaN(log.duration)
                          ? log.duration.toFixed(1)
                          : "—"} ms
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}