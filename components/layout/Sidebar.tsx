"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";

const navigation = [
  {
    label: "WORKSPACE",
    items: [
      {
        name: "Overview",
        href: "/",
        icon: LayoutDashboard,
      },
      {
        name: "National statistics",
        href: "/ministry/dashboard",
        icon: ChartNoAxesCombined,
      },
    ],
  },
  {
    label: "REGISTRY MANAGEMENT",
    items: [
      {
        name: "Federations",
        href: "/ministry/federations",
        icon: Building2,
      },
      {
        name: "Sport codes",
        href: "/ministry/sport-codes",
        icon: Trophy,
      },
      {
        name: "Player registry",
        href: "/ministry/players",
        icon: Users,
      },
      {
        name: "Licences",
        href: "/ministry/licences",
        icon: ClipboardList,
      },
    ],
  },
];

type SidebarProps = {
  mobileOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({
  mobileOpen,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[var(--navy-950)] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[82px] items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
            <Activity size={23} className="text-[#f3c64e]" />
          </div>

          <div>
            <p className="text-sm font-bold tracking-wide">SPORTS REGISTRY</p>
            <p className="mt-0.5 text-[10px] tracking-[0.18em] text-slate-400">
              RWANDA · MINISTRY
            </p>
          </div>
        </div>

        <div className="border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f3c64e] text-sm font-bold text-[#172640]">
              M
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">Ministry Portal</p>
              <p className="mt-1 text-[10px] text-slate-400">
                Administration
              </p>
            </div>

            <ChevronDown size={15} className="text-slate-400" />
          </div>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.label}>
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.16em] text-slate-500">
                {group.label}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] transition-colors ${
                        active
                          ? "bg-[#3474c8] font-semibold text-white shadow-lg shadow-blue-950/20"
                          : "text-slate-300 hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.8} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="space-y-1 border-t border-white/10 px-4 py-5">
          <Link
            href="/ministry/settings"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
          >
            <Settings size={18} />
            Settings
          </Link>

          <Link
            href="/help"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
          >
            <CircleHelp size={18} />
            Help and support
          </Link>

          <div className="mt-4 flex items-center gap-2 px-3 pt-3 text-[10px] text-slate-500">
            <ShieldCheck size={14} />
            <span>Secure government workspace</span>
          </div>
        </div>
      </aside>
    </>
  );
}
