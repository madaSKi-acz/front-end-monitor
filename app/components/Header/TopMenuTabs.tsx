interface TopMenuTabsProps {
  activeTab: 'metrics' | 'logs';
  setActiveTab: (tab: 'metrics' | 'logs') => void;
  hasData: boolean;
  hasLogs: boolean;
}

export function TopMenuTabs({ activeTab, setActiveTab, hasData, hasLogs }: TopMenuTabsProps) {
  return (
    <div className="w-full max-w-none">
      {/* Full-width connected tab group with dashed border */}
      <div className="inline-flex w-full rounded-lg border-2 border-dashed border-zinc-300 dark:border-zinc-700 bg-white/50 dark:bg-black/50 backdrop-blur-xl overflow-hidden">
        
        <button
          onClick={() => setActiveTab('metrics')}
          disabled={!hasData}
          className={`flex-1 py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer ${
            activeTab === 'metrics'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400'
          } ${!hasData ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Metrics
        </button>

        {/* Thin separator line between tabs */}
        <div className="w-px bg-zinc-300 dark:bg-zinc-700" />

        <button
          onClick={() => setActiveTab('logs')}
          disabled={!hasLogs}
          className={`flex-1 py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer ${
            activeTab === 'logs'
              ? 'bg-green-600 text-white shadow-sm'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-green-600 dark:hover:text-green-400'
          } ${!hasLogs ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Logs
        </button>
      </div>
    </div>
  );
}