// app/components/RequestLogTable.tsx
import { Badge } from "@/components/ui/badge";

interface RequestLogEntry {
  timestamp: string;
  method: string;
  path: string;
  status: number;
  duration: number; // should be number, but we'll guard against undefined
}

interface RequestLogTableProps {
  logs: RequestLogEntry[];
}

export function RequestLogTable({ logs }: RequestLogTableProps) {
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
        Recent Requests
      </h2>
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
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="h-24 text-center text-muted-foreground">
                    No requests yet
                  </td>
                </tr>
              ) : (
                logs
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