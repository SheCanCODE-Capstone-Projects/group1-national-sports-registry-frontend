import Link from "next/link";
import { Activity } from "lucide-react";

type AuthLayoutProps = {
  children: React.ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)]">
      <header className="flex h-20 items-center border-b border-[var(--border)] bg-white px-6 sm:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--navy-950)] text-[#f3c64e]">
            <Activity size={22} />
          </div>
          <div>
            <p className="text-sm font-bold tracking-wide text-[var(--navy-950)]">
              SPORTS REGISTRY
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.16em] text-[var(--muted)]">
              RWANDA
            </p>
          </div>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">{children}</div>
      </main>

      <footer className="border-t border-[var(--border)] px-6 py-5 text-center text-xs text-[var(--muted)]">
        Rwanda National Sports Registry
      </footer>
    </div>
  );
}
