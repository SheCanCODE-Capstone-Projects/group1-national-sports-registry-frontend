"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

type MinistryLayoutProps = {
  children: React.ReactNode;
};

export default function MinistryLayout({
  children,
}: MinistryLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopExpanded, setDesktopExpanded] = useState(false);
  const [desktopPinned, setDesktopPinned] = useState(false);

  const sidebarExpanded = desktopExpanded || desktopPinned;

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        desktopExpanded={sidebarExpanded}
        desktopPinned={desktopPinned}
        onDesktopToggle={() => setDesktopPinned((current) => !current)}
        onDesktopExpand={() => setDesktopExpanded(true)}
        onDesktopCollapse={() => setDesktopExpanded(false)}
      />

      <div className="min-h-screen lg:pl-[76px]">
        <Topbar onMenuClick={() => setMobileOpen(true)} />

        <main className="mx-auto min-h-[calc(100vh-76px)] w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-[var(--border)] px-4 py-5 text-center text-[11px] text-[var(--muted)] sm:px-6 lg:px-8">
          Rwanda National Sports Registry · Ministry Administration
        </footer>
      </div>
    </div>
  );
}