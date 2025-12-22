"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { DataTablePagination } from "@/app/components/ui/data-table-pagination";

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
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // 1️⃣ Filter first
  const filteredLogs = logs.filter((log) => {
    if (filter === "success") return log.status < 400;
    if (filter === "failure") return log.status >= 400;
    return true;
  });

  // 2️⃣ Pagination logic (same as ProductsTable)
  const totalItems = filteredLogs.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="mt-12">
      {/* Header + Filter */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          Recent Requests ({filteredLogs.length})
        </h2>

        <div className="inline-flex rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          {(["all", "success", "failure"] as FilterType[]).map((type, idx) => (
            <button
              key={type}
              onClick={() => {
                setFilter(type);
                setCurrentPage(1);
              }}
              className={`px-3 py-1 text-xs font-medium transition-all cursor-pointer
                ${idx === 1 ? "border-x border-zinc-300 dark:border-zinc-700" : ""}
                ${
                  filter === type
                    ? type === "success"
                      ? "bg-green-600 text-white"
                      : type === "failure"
                      ? "bg-red-600 text-white"
                      : "bg-blue-600 text-white"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
            >
              {type === "all"
                ? "All"
                : type === "success"
                ? "Success"
                : "Failures"}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden">
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50 sticky top-0">
              <tr>
                <th className="h-10 px-4 text-left font-medium">Time</th>
                <th className="h-10 px-4 text-left font-medium">Method</th>
                <th className="h-10 px-4 text-left font-medium">Path</th>
                <th className="h-10 px-4 text-left font-medium">Status</th>
                <th className="h-10 px-4 text-left font-medium">Duration</th>
              </tr>
            </thead>
            <tbody>
              {paginatedLogs.length === 0 ? (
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
                paginatedLogs.map((log, i) => (
                  <tr
                    key={`${log.timestamp}-${i}`}
                    className="border-b transition-colors hover:bg-muted/50"
                  >
                    <td className="p-4">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </td>
                    <td className="p-4">
                      <Badge variant="outline">{log.method}</Badge>
                    </td>
                    <td className="p-4 font-mono text-xs">{log.path}</td>
                    <td className="p-4">
                      <Badge
                        variant={log.status < 400 ? "default" : "destructive"}
                      >
                        {log.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-xs text-muted-foreground">
                      {typeof log.duration === "number" && !isNaN(log.duration)
                        ? log.duration.toFixed(1)
                        : "—"}{" "}
                      ms
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (identical to ProductsTable) */}
        <DataTablePagination
          currentPage={currentPage}
          totalPages={totalPages > 0 ? totalPages : 1}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={(newItemsPerPage: number) => {
            setItemsPerPage(newItemsPerPage);
            setCurrentPage(1);
          }}
        />
      </div>
    </div>
  );
}
