"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { METRICS, MetricKey, MetricSnapshot } from "@/lib/metrics";

interface MetricsChartProps {
  data: MetricSnapshot[];
  metric: MetricKey;
}

export function MetricsChart({
  data,
  metric,
}: MetricsChartProps) {
  const meta = METRICS[metric];

  return (
    <div className="h-96 w-full rounded-lg border bg-card p-4">
      <h3 className="mb-4 text-sm font-semibold">
        {meta.label}
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis
            dataKey="time"
            minTickGap={30}
            tick={{ fontSize: 12 }}
          />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey={metric}
            stroke={meta.color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
