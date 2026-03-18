"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { logoutCurrentUser } from "@/services/auth";
import { useAppStore } from "@/store/app-store";

const navigation = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/analytics", label: "Analytics" },
  { href: "/patients", label: "Patient Details" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const authUser = useAppStore((state) => state.authUser);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut(): Promise<void> {
    setIsSigningOut(true);

    try {
      await logoutCurrentUser();
      router.replace("/login");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden px-4 py-4 md:px-8 md:py-6">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_10%,rgba(15,118,110,0.16),transparent_40%),radial-gradient(circle_at_80%_5%,rgba(249,115,22,0.16),transparent_35%),linear-gradient(145deg,#eef8f5_0%,#f8fbff_45%,#fff8ef_100%)]" />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 md:gap-5">
        <header className="glass-surface flex items-center justify-between rounded-2xl px-4 py-3 md:hidden">
          <p className="text-sm font-semibold tracking-[0.04em] text-[var(--color-ink)]">
            RagaCare Hub
          </p>
          <Button
            className="h-9 rounded-lg px-3 text-xs"
            onClick={handleSignOut}
            variant="ghost"
          >
            {isSigningOut ? "Signing out..." : "Sign out"}
          </Button>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-[260px_1fr] md:gap-5">
          <aside className="glass-surface hidden rounded-3xl p-5 md:flex md:flex-col md:gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Care Platform
              </p>
              <h1 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">RagaCare Hub</h1>
            </div>

            <nav className="space-y-2">
              {navigation.map((item) => {
                const isActive = pathname.startsWith(item.href);

                return (
                  <Link
                    className={cn(
                      "block rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[var(--color-brand-soft)] text-[var(--color-brand-ink)]"
                        : "text-[var(--color-muted)] hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-ink)]",
                    )}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto space-y-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              <p className="text-xs text-[var(--color-muted)]">Signed in as</p>
              <p className="truncate text-sm font-semibold text-[var(--color-ink)]">
                {authUser?.email ?? "Clinician"}
              </p>
              <Button
                className="mt-2 w-full"
                onClick={handleSignOut}
                variant="secondary"
              >
                {isSigningOut ? "Signing out..." : "Sign out"}
              </Button>
            </div>
          </aside>

          <main className="space-y-4">
            <header className="glass-surface hidden items-center justify-between rounded-3xl px-5 py-4 md:flex">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                  B2B Healthcare SaaS
                </p>
                <p className="mt-1 text-xl font-semibold text-[var(--color-ink)]">
                  Provider Operations Workspace
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[var(--color-muted)]">Current user</p>
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  {authUser?.email ?? "Clinician"}
                </p>
              </div>
            </header>

            <nav className="glass-surface flex gap-2 overflow-x-auto rounded-2xl p-2 md:hidden">
              {navigation.map((item) => {
                const isActive = pathname.startsWith(item.href);

                return (
                  <Link
                    className={cn(
                      "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[var(--color-brand-soft)] text-[var(--color-brand-ink)]"
                        : "text-[var(--color-muted)]",
                    )}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

