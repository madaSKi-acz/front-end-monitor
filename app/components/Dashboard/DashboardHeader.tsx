export function DashboardHeader() {
  return (
    <div className="text-center mb-12 mt-6">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 bg-clip-text text-transparent dark:from-zinc-100 dark:via-zinc-200 dark:to-zinc-100 mb-4">
        Dashboard views
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 text-xl max-w-2xl mx-auto leading-relaxed">
        Real-time system metrics, request logs, and application performance monitoring
      </p>
    </div>
  );
}