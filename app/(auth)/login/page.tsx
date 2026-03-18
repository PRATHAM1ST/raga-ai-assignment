import { LoginForm } from "@/components/auth/LoginForm";

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = await searchParams;
  const rawNext = resolvedSearchParams.next;
  const nextPath =
    typeof rawNext === "string" && rawNext.startsWith("/")
      ? rawNext
      : "/dashboard";

  return (
    <section className="relative min-h-screen overflow-hidden px-4 py-8 md:px-8 md:py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(15,118,110,0.24),transparent_38%),radial-gradient(circle_at_85%_10%,rgba(249,115,22,0.2),transparent_32%),linear-gradient(160deg,#f1fbf7_0%,#f8fbff_48%,#fff8ee_100%)]" />

      <div className="mx-auto grid h-full min-h-[82vh] w-full max-w-6xl grid-cols-1 items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <article className="glass-surface rounded-3xl p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
            B2B Healthcare SaaS
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-[var(--color-ink)]">
            Clinical operations made real-time and actionable
          </h1>
          <p className="mt-4 max-w-xl text-base text-[var(--color-muted)]">
            Coordinate provider workflows, monitor adherence trends, and manage high-risk cohorts from a single secure workspace.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">Modules</p>
              <p className="mt-1 text-lg font-bold text-[var(--color-ink)]">04</p>
            </div>
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">State Engine</p>
              <p className="mt-1 text-lg font-bold text-[var(--color-ink)]">Zustand</p>
            </div>
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">Auth</p>
              <p className="mt-1 text-lg font-bold text-[var(--color-ink)]">Firebase</p>
            </div>
          </div>
        </article>

        <div className="flex justify-center md:justify-end">
          <LoginForm nextPath={nextPath} />
        </div>
      </div>
    </section>
  );
}

