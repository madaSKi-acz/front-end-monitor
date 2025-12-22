// app/users/page.tsx
import { TopMenu } from "@/app/components/Header/TopMenu";

export default function UsersPage() {
  return (
    <>
      <TopMenu />
      <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-black dark:to-zinc-950">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
            Users Management
          </h1>
          <div className="bg-white/80 dark:bg-black/80 backdrop-blur-xl rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 p-8">
            <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-8">
              Manage user roles, permissions, and activity logs.
            </p>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-16 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-xl animate-pulse"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}