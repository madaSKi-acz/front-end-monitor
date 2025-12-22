interface TopMenuTabsProps {
  activeTab: "metrics" | "logs" | "charts";
  setActiveTab: (tab: "metrics" | "logs" | "charts") => void;
  hasData: boolean;
  hasLogs: boolean;
  hasChartData: boolean;
}

type TabKey = "metrics" | "logs" | "charts";

export function TopMenuTabs({
  activeTab,
  setActiveTab,
  hasData,
  hasLogs,
  hasChartData,
}: TopMenuTabsProps) {
  const tabs: {
    key: TabKey;
    label: string;
    enabled: boolean;
  }[] = [
    { key: "metrics", label: "Metrics", enabled: hasData },
    { key: "logs", label: "Logs", enabled: hasLogs },
    { key: "charts", label: "Charts", enabled: hasChartData },
  ];

  return (
    <div className="inline-flex w-full rounded-lg border-2 border-dashed overflow-hidden">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          disabled={!tab.enabled}
          onClick={() => setActiveTab(tab.key)}
          className={`flex-1 py-3 text-sm font-semibold transition
            ${
              activeTab === tab.key
                ? "bg-blue-600 text-white"
                : "text-zinc-600 hover:text-blue-600"
            }
            ${!tab.enabled ? "opacity-50 cursor-not-allowed" : ""}
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
