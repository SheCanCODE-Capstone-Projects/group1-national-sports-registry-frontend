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
  PanelLeftClose,
  PanelLeftOpen,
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
  desktopExpanded: boolean;
  desktopPinned: boolean;
  onDesktopToggle: () => void;
  onDesktopExpand: () => void;
  onDesktopCollapse: () => void;
};

export default function Sidebar({
  mobileOpen,
  onClose,
  desktopExpanded,
  desktopPinned,
  onDesktopToggle,
  onDesktopExpand,
  onDesktopCollapse,
}: SidebarProps) {
  const pathname = usePathname();

  const sidebarWidth = desktopExpanded ? "w-[270px]" : "w-[76px]";

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        onMouseEnter={() => {
          if (!desktopPinned) onDesktopExpand();
        }}
        onMouseLeave={() => {
          if (!desktopPinned) onDesktopCollapse();
        }}
        className={`
          fixed inset-y-0 left-0 z-50
          flex flex-col overflow-hidden
          bg-[var(--navy-950)] text-white
          shadow-xl shadow-slate-950/10
          transition-[width,transform] duration-300 ease-in-out
          ${sidebarWidth}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Brand and sidebar toggle */}
        <div className="flex h-[82px] shrink-0 items-center border-b border-white/10 px-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
              <Activity size={23} className="text-[#f3c64e]" />
            </div>

            {desktopExpanded && (
              <div className="min-w-0">
                <p className="whitespace-nowrap text-sm font-bold tracking-wide">
                  SPORTS REGISTRY
                </p>
                <p className="mt-0.5 whitespace-nowrap text-[10px] tracking-[0.18em] text-slate-400">
                  RWANDA · MINISTRY
                </p>
              </div>
            )}
          </div>

          {/* <button
            type="button"
            onClick={onDesktopToggle}
            aria-label={
              desktopPinned
                ? "Unpin expanded sidebar"
                : "Pin expanded sidebar"
            }
            title={desktopPinned ? "Unpin sidebar" : "Keep sidebar open"}
            className={`
              hidden h-9 w-9 shrink-0 items-center justify-center
              rounded-lg text-slate-400 transition
              hover:bg-white/10 hover:text-white
              lg:flex
              ${desktopExpanded ? "" : "absolute right-3"}
            `}
          >
            {desktopPinned ? (
              <PanelLeftClose size={18} />
            ) : (
              <PanelLeftOpen size={18} />
            )}
          </button> */}
        </div>

        {/* Ministry portal */}
        <div className="shrink-0 border-b border-white/10 p-3">
          <div
            title={!desktopExpanded ? "Ministry Portal" : undefined}
            className={`flex items-center gap-3 rounded-xl bg-white/[0.06] p-2.5 ${
              desktopExpanded ? "" : "justify-center"
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f3c64e] text-sm font-bold text-[#172640]">
              M
            </div>

            {desktopExpanded && (
              <>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold">
                    Ministry Portal
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    Administration
                  </p>
                </div>

                <ChevronDown size={15} className="text-slate-400" />
              </>
            )}
          </div>
        </div>

        {/* Main navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto overflow-x-hidden px-3 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navigation.map((group) => (
            <div key={group.label}>
              {desktopExpanded && (
                <p className="mb-3 whitespace-nowrap px-3 text-[10px] font-semibold tracking-[0.16em] text-slate-500">
                  {group.label}
                </p>
              )}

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
                      title={!desktopExpanded ? item.name : undefined}
                      aria-current={active ? "page" : undefined}
                      className={`
                        flex h-11 items-center gap-3 rounded-lg
                        transition-all duration-200
                        ${
                          desktopExpanded
                            ? "px-3"
                            : "justify-center px-0"
                        }
                        ${
                          active
                            ? "bg-[#3474c8] font-semibold text-white shadow-lg shadow-blue-950/20"
                            : "text-slate-300 hover:bg-white/[0.08] hover:text-white"
                        }
                      `}
                    >
                      <Icon
                        size={19}
                        strokeWidth={1.8}
                        className="shrink-0"
                      />

                      {desktopExpanded && (
                        <span className="whitespace-nowrap text-[13px]">
                          {item.name}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom navigation */}
        <div className="shrink-0 space-y-1 border-t border-white/10 px-3 py-5">
          <Link
            href="/ministry/settings"
            onClick={onClose}
            title={!desktopExpanded ? "Settings" : undefined}
            className={`flex h-11 items-center gap-3 rounded-lg text-slate-300 transition hover:bg-white/[0.08] hover:text-white ${
              desktopExpanded ? "px-3" : "justify-center"
            }`}
          >
            <Settings size={19} className="shrink-0" />
            {desktopExpanded && (
              <span className="whitespace-nowrap text-[13px]">
                Settings
              </span>
            )}
          </Link>

          <Link
            href="/help"
            onClick={onClose}
            title={!desktopExpanded ? "Help and support" : undefined}
            className={`flex h-11 items-center gap-3 rounded-lg text-slate-300 transition hover:bg-white/[0.08] hover:text-white ${
              desktopExpanded ? "px-3" : "justify-center"
            }`}
          >
            <CircleHelp size={19} className="shrink-0" />
            {desktopExpanded && (
              <span className="whitespace-nowrap text-[13px]">
                Help and support
              </span>
            )}
          </Link>

          {desktopExpanded && (
            <div className="flex items-center gap-2 px-3 pt-4 text-[10px] text-slate-500">
              <ShieldCheck size={14} />
              <span className="whitespace-nowrap">
                Secure government workspace
              </span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}