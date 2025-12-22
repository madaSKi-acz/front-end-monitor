"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { TopMenu } from "../Header/TopMenu";
import { DashboardHeader } from "./DashboardHeader";
import { TopMenuTabs } from "../Header/TopMenuTabs";
import { MonitorCards } from "./MonitorCards";
import { RequestLogTable } from "../RequestsTable/RequestLogTable";
import { LoadingSkeleton } from "../LoadingSkeleton";
import { MetricsChart } from "./MetricsChart";
import { MetricSelector } from "./MetricSelector";
import { ChartMetric, MetricSnapshot } from "@/lib/metrics";

interface MonitorData {
  requests_received_total: number;
  requests_handled_total: number;
  cpu_usage_percent: number;
  ram_usage_mb: number;
  ram_total_mb: number;
  disk_usage_gb: number;
  disk_total_gb: number;
  goroutines: number;
  uptime_seconds: number;
}

interface RequestLogEntry {
  timestamp: string;
  method: string;
  path: string;
  status: number;
  duration: number;
}

export function ServerMonitorDashboard() {
  const [data, setData] = useState<MonitorData | null>(null);
  const [logs, setLogs] = useState<RequestLogEntry[]>([]);
  const [history, setHistory] = useState<MetricSnapshot[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [activeTab, setActiveTab] =
    useState<"metrics" | "logs" | "charts">("metrics");
  const [selectedMetric, setSelectedMetric] =
  useState<ChartMetric>("cpu");

  const fetchData = async () => {
    try {
      const [monitorRes, logsRes] = await Promise.all([
        axiosInstance.get<MonitorData>("/monitor"),
        axiosInstance.get<RequestLogEntry[]>("/request-logs"),
      ]);

      const m = monitorRes.data;
      const now = new Date().toLocaleTimeString();

      setData(m);
      setLogs(logsRes.data);
      setLastUpdated(new Date());

      setHistory((prev) => {
        const next: MetricSnapshot = {
          time: now,
          cpu: m.cpu_usage_percent,
          ram:
            m.ram_total_mb > 0
              ? (m.ram_usage_mb / m.ram_total_mb) * 100
              : 0,
          disk:
            m.disk_total_gb > 0
              ? (m.disk_usage_gb / m.disk_total_gb) * 100
              : 0,
          goroutines: m.goroutines,
          requests: m.requests_handled_total,
        };

        return [...prev.slice(-300), next];
      });

      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
  let cancelled = false;

  const run = async () => {
    if (!cancelled) {
      await fetchData();
    }
  };

  // ⏱ async initial fetch (no sync setState)
  const timeout = setTimeout(run, 0);

  // 🔁 polling
  const interval = setInterval(run, 3000);

  return () => {
    cancelled = true;
    clearTimeout(timeout);
    clearInterval(interval);
  };
}, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-black dark:to-zinc-950">
      <TopMenu lastUpdated={lastUpdated} />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <DashboardHeader lastUpdated={lastUpdated} />

        {loading && !data ? (
          <LoadingSkeleton />
        ) : (
          <div className="space-y-8">
            <TopMenuTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              hasData={!!data}
              hasLogs={logs.length > 0}
              hasChartData={history.length > 0}
            />

            {activeTab === "metrics" && data && (
              <MonitorCards data={data} />
            )}

            {activeTab === "logs" && (
              <RequestLogTable logs={logs} />
            )}

            {activeTab === "charts" && (
              <div className="space-y-4">
                <MetricSelector
                  value={selectedMetric}
                  onChange={setSelectedMetric}
                />
                <MetricsChart
                  data={history}
                  metric={selectedMetric}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
