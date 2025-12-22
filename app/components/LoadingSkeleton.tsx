export function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header skeleton */}
      <div className="space-y-4">
        <div className="h-12 w-64 bg-zinc-200 dark:bg-zinc-800 rounded-xl mx-auto animate-pulse" />
        <div className="h-6 w-96 bg-zinc-200 dark:bg-zinc-800 rounded-xl mx-auto animate-pulse" />
      </div>
      
      {/* Cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse space-y-4">
            <div className="h-32 bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
            <div className="h-6 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded-lg mx-auto" />
          </div>
        ))}
      </div>
      
      {/* Table skeleton */}
      <div className="bg-white/50 dark:bg-black/50 backdrop-blur-xl rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 overflow-hidden">
        <div className="h-14 bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 border-t border-zinc-200/50 dark:border-zinc-800/50 animate-pulse flex gap-4 p-4">
            <div className="w-20 h-4 bg-zinc-200 dark:bg-zinc-800 rounded" />
            <div className="w-24 h-4 bg-zinc-200 dark:bg-zinc-800 rounded flex-1" />
            <div className="w-20 h-4 bg-zinc-200 dark:bg-zinc-800 rounded" />
            <div className="w-24 h-4 bg-zinc-200 dark:bg-zinc-800 rounded" />
            <div className="w-20 h-4 bg-zinc-200 dark:bg-zinc-800 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}