"use client";

import { Badge } from "@/components/ui/badge";
import { RequestLogEntry } from "@/lib/types";

interface RequestLogRowsProps {
  logs: RequestLogEntry[];
}

export function RequestLogRows({ logs }: RequestLogRowsProps) {
  if (logs.length === 0) {
    return (
      <tr>
        <td colSpan={5} className="h-24 text-center text-muted-foreground">
          No requests to display
        </td>
      </tr>
    );
  }

  return (
    <>
      {logs.map((log, i) => (
        <tr
          key={`${log.timestamp}-${log.method}-${log.path}-${i}`}
          className="border-b transition-colors hover:bg-muted/50"
        >
          <td className="p-4 align-middle">
            {new Date(log.timestamp).toLocaleTimeString()}
          </td>
          <td className="p-4 align-middle">
            <Badge variant="outline">{log.method}</Badge>
          </td>
          <td className="p-4 align-middle font-mono text-xs">{log.path}</td>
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
      ))}
    </>
  );
}