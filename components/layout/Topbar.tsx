"use client";

import {
  Bell,
  Menu,
  Search,
  ChevronDown,
} from "lucide-react";

type TopbarProps = {
  onMenuClick: () => void;
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[var(--border)] bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--navy-900)] hover:bg-slate-50 lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="hidden items-center gap-2 text-xs text-[var(--muted)] sm:flex">
          <span>Ministry workspace</span>
          <span>/</span>
          <span className="font-semibold text-[var(--navy-900)]">
            National administration
          </span>
        </div>

        <p className="truncate text-xs font-semibold text-[var(--navy-900)] sm:hidden">
          Ministry workspace
        </p>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          aria-label="Search registry"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition hover:bg-slate-100 hover:text-[var(--navy-900)]"
        >
          <Search size={19} />
        </button>

        <button
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition hover:bg-slate-100 hover:text-[var(--navy-900)]"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#e85d4a]" />
        </button>

        <div className="hidden h-8 w-px bg-[var(--border)] sm:block" />

        <button className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-slate-50">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9f1fc] text-xs font-bold text-[#2459a6]">
            MA
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-[var(--navy-900)]">
              Ministry Admin
            </p>
            <p className="mt-0.5 text-[10px] text-[var(--muted)]">
              Administrator
            </p>
          </div>

          <ChevronDown
            size={15}
            className="hidden text-[var(--muted)] sm:block"
          />
        </button>
      </div>
    </header>
  );
}
