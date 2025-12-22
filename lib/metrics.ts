export type MetricKey =
  | "cpu"
  | "ram"
  | "disk"
  | "goroutines"
  | "requests";

export type ChartMetric = MetricKey | "all";

export interface MetricSnapshot {
  time: string;
  cpu: number;
  ram: number;
  disk: number;
  goroutines: number;
  requests: number;
}

export const METRICS: Record<
  MetricKey,
  { label: string; color: string }
> = {
  cpu: { label: "CPU Usage (%)", color: "#ef4444" },
  ram: { label: "RAM Usage (%)", color: "#3b82f6" },
  disk: { label: "Disk Usage (%)", color: "#a855f7" },
  goroutines: { label: "Goroutines", color: "#22c55e" },
  requests: { label: "Requests Handled", color: "#f59e0b" },
};
