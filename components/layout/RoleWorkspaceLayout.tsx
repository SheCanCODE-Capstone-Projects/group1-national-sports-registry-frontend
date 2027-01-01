import Link from "next/link";
import { Activity, ArrowRight, CircleHelp, Settings } from "lucide-react";
import type { ReactNode } from "react";

type NavigationItem = {
  label: string;
  href: string;
};

type RoleWorkspaceLayoutProps = {
  role: "Club Administration" | "Federation Administration";
  initials: string;
  navigation: NavigationItem[];
  children: ReactNode;
};

export default function RoleWorkspaceLayout({
  role,
  initials,
  navigation,
  children,
}: RoleWorkspaceLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--background)] lg:flex">
      <aside className="flex w-full shrink-0 flex-col bg-[var(--navy-950)] text-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-64">
        <div className="flex h-[76px] items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
            <Activity size={22} className="text-[#f3c64e]" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-wide">SPORTS REGISTRY</p>
            <p className="mt-0.5 text-[10px] tracking-[0.16em] text-slate-400">
              RWANDA
            </p>
          </div>
        </div>

        <div className="border-b border-white/10 p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Workspace
          </p>
          <p className="mt-2 text-sm font-semibold">{role}</p>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-lg px-3 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
              <ArrowRight size={15} />
            </Link>
          ))}
        </nav>

        <div className="space-y-1 border-t border-white/10 p-4">
          <Link
            href="/help"
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <CircleHelp size={17} />
            Help and support
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <Settings size={17} />
            Sign out
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1 lg:ml-64">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[var(--border)] bg-white/95 px-5 backdrop-blur sm:px-8">
          <div>
            <p className="text-xs text-[var(--muted)]">
              Rwanda National Sports Registry
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--navy-900)]">
              {role}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9f1fc] text-xs font-bold text-[#2459a6]">
            {initials}
          </div>
        </header>

        <main className="mx-auto min-h-[calc(100vh-76px)] w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-[var(--border)] px-4 py-5 text-center text-[11px] text-[var(--muted)]">
          Rwanda National Sports Registry
        </footer>
      </div>
    </div>
  );
}
