"use client";

import { useEffect, useState } from "react";
import { MonitorCards } from "./MonitorCards";
import { RequestLogTable } from "../RequestsTable/RequestLogTable";
import { DashboardHeader } from "./DashboardHeader";
import { TopMenu } from "../Header/TopMenu";
import { LoadingSkeleton } from "../LoadingSkeleton";
import { TopMenuTabs } from "../Header/TopMenuTabs";
import axiosInstance from "@/app/lib/axiosInstance";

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
  const [requestLogs, setRequestLogs] = useState<RequestLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [activeTab, setActiveTab] = useState<'metrics' | 'logs'>('metrics');

  const fetchData = async () => {
    try {
      const [monitorRes, logsRes] = await Promise.all([
        axiosInstance.get<MonitorData>("/monitor"),
        axiosInstance.get<RequestLogEntry[]>("/request-logs"),
      ]);

      setData(monitorRes.data);
      setRequestLogs(logsRes.data);
      setLastUpdated(new Date());
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch data:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    const initial = setTimeout(fetchData, 0);
    const interval = setInterval(fetchData, 3000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  const formatUptime = (seconds: number) => {
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${d > 0 ? `${d}d ` : ""}${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const ramPercent = data && data.ram_total_mb > 0
    ? ((data.ram_usage_mb / data.ram_total_mb) * 100).toFixed(1)
    : "—";

  const diskPercent = data && data.disk_total_gb > 0
    ? ((data.disk_usage_gb / data.disk_total_gb) * 100).toFixed(1)
    : "—";

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-black dark:to-zinc-950">
      <TopMenu />
      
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
              hasLogs={requestLogs.length > 0}
            />
            
            <div className="animate-fadeIn">
              {activeTab === 'metrics' && data && (
                <MonitorCards
                  data={data}
                  formatUptime={formatUptime}
                  ramPercent={ramPercent}
                  diskPercent={diskPercent}
                />
              )}
              {activeTab === 'logs' && (
                <RequestLogTable logs={requestLogs} />
              )}
            </div>
          </div>
        )}

        <div className="mt-16 text-center text-sm text-zinc-500">
          Monitoring{" "}
          <span className="font-mono font-semibold">http://localhost:8080/monitor</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
      `}</style>
    </div>
  );
}