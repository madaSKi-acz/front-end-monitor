"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  METRICS,
  MetricKey,
  ChartMetric,
  MetricSnapshot,
} from "@/lib/metrics";

interface MetricsChartProps {
  data: MetricSnapshot[];
  metric: ChartMetric;
}

export function MetricsChart({
  data,
  metric,
}: MetricsChartProps) {
  return (
    <div className="h-96 w-full rounded-lg border bg-card p-4">
      <h3 className="mb-4 text-sm font-semibold">
        {metric === "all"
          ? "All Metrics"
          : METRICS[metric].label}
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" minTickGap={30} />
          <YAxis />
          <Tooltip />
          {metric === "all" && <Legend />}

          {metric === "all"
            ? (Object.keys(METRICS) as MetricKey[]).map(
                (key) => (
                  <Line
                    key={key}
                    type="monotone"
                    dataKey={key}
                    stroke={METRICS[key].color}
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />
                )
              )
            : (
              <Line
                type="monotone"
                dataKey={metric}
                stroke={METRICS[metric].color}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
