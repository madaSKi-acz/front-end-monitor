"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LiveIndicator } from "../Dashboard/LiveIndicator";
import { DarkModeToggle } from "./DarkModeToggle";

interface DesktopTopMenuProps {
  lastUpdated: Date | null;
}

export function DesktopTopMenu({ lastUpdated }: DesktopTopMenuProps) {
  const pathname = usePathname();

  const menuItems = [
    { href: "/", label: "Monitor" },
    { href: "/products", label: "Products" },
    { href: "/settings", label: "Settings" },
  ];

  return (
    <nav className="bg-white/20 dark:bg-black/20 backdrop-blur-xl sticky top-0 z-50 border-b border-zinc-200/30 dark:border-zinc-800/30">
      <div className="px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">

          {/* Left: Live Time */}
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <LiveIndicator />
            <span suppressHydrationWarning>
              {(lastUpdated ?? new Date()).toLocaleTimeString()}
            </span>
          </div>

          {/* Center: Menu */}
          <div className="flex items-center gap-3">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  pathname === item.href
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <DarkModeToggle />
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-semibold shadow-lg ring-4 ring-green-500/20 cursor-pointer">
              NH
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
