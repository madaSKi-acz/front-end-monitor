// app/components/MonitorCards.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Cpu,
  HardDrive,
  MemoryStick,
  Server,
  Timer,
} from "lucide-react";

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

interface MonitorCardsProps {
  data: {
    requests_received_total: number;
    requests_handled_total: number;
    cpu_usage_percent: number;
    ram_usage_mb: number;
    ram_total_mb: number;
    disk_usage_gb: number;
    disk_total_gb: number;
    goroutines: number;
    uptime_seconds: number;
  };
}

export function MonitorCards({ data }: MonitorCardsProps) {
  if (!data) return null;

  const formatUptime = (seconds: number): string => {
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    return `${d ? `${d}d ` : ""}${h
      .toString()
      .padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s
      .toString()
      .padStart(2, "0")}`;
  };

  const ramPercent =
    data.ram_total_mb > 0
      ? ((data.ram_usage_mb / data.ram_total_mb) * 100).toFixed(1)
      : "—";

  const diskPercent =
    data.disk_total_gb > 0
      ? ((data.disk_usage_gb / data.disk_total_gb) * 100).toFixed(1)
      : "—";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* CPU */}
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
          <Cpu className="h-5 w-5 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{data.cpu_usage_percent.toFixed(1)}%</div>
          <div className="mt-3 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-3 overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${data.cpu_usage_percent}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* RAM */}
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Memory</CardTitle>
          <MemoryStick className="h-5 w-5 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{data.ram_usage_mb.toFixed(0)} MB</div>
          <p className="text-xs text-zinc-500 mt-1">
            of {data.ram_total_mb.toFixed(0)} MB ({ramPercent === "—" ? "Loading..." : `${ramPercent}%`})
          </p>
          <div className="mt-3 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-3 overflow-hidden">
            <div
              className="bg-green-600 h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: data.ram_total_mb > 0 ? `${ramPercent}%` : "0%" }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Disk */}
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Disk</CardTitle>
          <HardDrive className="h-5 w-5 text-purple-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{data.disk_usage_gb.toFixed(1)} GB</div>
          <p className="text-xs text-zinc-500 mt-1">
            of {data.disk_total_gb.toFixed(1)} GB ({diskPercent === "—" ? "Loading..." : `${diskPercent}%`})
          </p>
          <div className="mt-3 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-3 overflow-hidden">
            <div
              className="bg-purple-600 h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: data.disk_total_gb > 0 ? `${diskPercent}%` : "0%" }}
            />
          </div>
        </CardContent>
      </Card>

      {/* HTTP Requests */}
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">HTTP Requests</CardTitle>
          <Activity className="h-5 w-5 text-orange-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{data.requests_received_total}</div>
          <div className="flex items-center gap-3 mt-3">
            <Badge className="bg-green-600">Success: {data.requests_handled_total}</Badge>
            <Badge variant="destructive">
              Failed: {data.requests_received_total - data.requests_handled_total}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Goroutines */}
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Goroutines</CardTitle>
          <Server className="h-5 w-5 text-indigo-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{data.goroutines}</div>
          <p className="text-xs text-zinc-500 mt-2">Active Go routines</p>
        </CardContent>
      </Card>

      {/* Uptime */}
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Uptime</CardTitle>
          <Timer className="h-5 w-5 text-teal-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{formatUptime(data.uptime_seconds)}</div>
          <p className="text-xs text-zinc-500 mt-2">Since server start</p>
        </CardContent>
      </Card>
    </div>
  );
}