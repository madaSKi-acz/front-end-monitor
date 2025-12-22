"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LiveIndicator } from "../Dashboard/LiveIndicator";
import { DarkModeToggle } from "./DarkModeToggle";

interface MobileTopMenuProps {
  lastUpdated: Date | null;
}

export function MobileTopMenu({ lastUpdated }: MobileTopMenuProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const displayTime = lastUpdated || new Date();

  const menuItems = [
    { href: "/", label: "Monitor" },
    { href: "/products", label: "Products" },
    { href: "/settings", label: "Settings" },
  ];

  return (
    <>
      <nav className="bg-white/20 dark:bg-black/20 backdrop-blur-xl sticky top-0 z-50 border-b border-zinc-200/30 dark:border-zinc-800/30">
        <div className="px-6">
          <div className="flex items-center justify-between h-16">

            {/* Left: Live Time */}
            <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
              <LiveIndicator />
              <span>
                {displayTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>

            {/* Right: Avatar + Hamburger */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white text-sm font-semibold shadow-md ring-3 ring-green-500/20 cursor-pointer">
                NH
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <svg className="w-6 h-6 text-zinc-700 dark:text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 bg-white/70 dark:bg-black/70 backdrop-blur-2xl shadow-lg border-b border-zinc-200/30 dark:border-zinc-800/30 z-40">
          <div className="px-6 py-4 space-y-3">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block w-full text-left px-5 py-3 rounded-xl text-base font-medium transition-all cursor-pointer ${
                  pathname === item.href
                    ? "bg-blue-600 text-white"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/80"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <div className="border-t border-zinc-200 dark:border-zinc-800 my-3" />

            <div className="flex items-center justify-between px-5 py-3">
              <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
                Dark mode
              </span>
              <DarkModeToggle />
            </div>
          </div>
        </div>
      )}
    </>
  );
}