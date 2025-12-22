"use client";

import { DesktopTopMenu } from "./DesktopTopMenu";
import { MobileTopMenu } from "./MobileTopMenu";

interface TopMenuProps {
  lastUpdated: Date | null;
}

export function TopMenu({ lastUpdated }: TopMenuProps) {
  return (
    <>
      {/* Desktop - hidden on mobile */}
      <div className="hidden lg:block">
        <DesktopTopMenu lastUpdated={lastUpdated} />
      </div>

      {/* Mobile - hidden on desktop */}
      <div className="lg:hidden">
        <MobileTopMenu lastUpdated={lastUpdated} />
      </div>
    </>
  );
}