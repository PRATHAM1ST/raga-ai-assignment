"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/shared/Skeleton";
import { useAnalyticsData } from "@/hooks/useAnalyticsData";
import { usePatientsData } from "@/hooks/usePatientsData";
import { formatDate } from "@/lib/utils";
import { sendFollowUpNotification } from "@/services/notifications";
import { useAppStore } from "@/store/app-store";

export default function DashboardModule() {
  const range = useAppStore((state) => state.analyticsRange);
  const { data, isLoading, error } = useAnalyticsData(range);
  const { patients } = usePatientsData("");
  const [notificationFeedback, setNotificationFeedback] = useState<string | null>(null);

  const spotlightPatient = useMemo(() => {
    return (
      patients
        .filter((patient) => patient.riskLevel === "High")
        .sort((a, b) => a.nextFollowUpISO.localeCompare(b.nextFollowUpISO))[0] ?? null
    );
  }, [patients]);

  async function triggerReminder(): Promise<void> {
    if (!spotlightPatient) {
      setNotificationFeedback("No high-risk patient available for reminder.");
      return;
    }

    const result = await sendFollowUpNotification(spotlightPatient.fullName);
    setNotificationFeedback(result.message);
  }

  return (
    <section className="space-y-4">
      <Card className="rounded-3xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Home Dashboard
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
              Care delivery health at a glance
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Monitoring {range} operational signals across active cohorts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button onClick={triggerReminder} variant="secondary">
              Trigger Follow-up Notification
            </Button>
            <Link href="/patients">
              <Button variant="primary">Open Patient Module</Button>
            </Link>
          </div>
        </div>

        {notificationFeedback ? (
          <p className="mt-3 text-sm text-[var(--color-brand-ink)]">{notificationFeedback}</p>
        ) : null}
      </Card>

      {isLoading ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Card key={index}>
                <Skeleton className="h-3 w-24" />
                <Skeleton className="mt-3 h-8 w-20" />
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.35fr_1fr]">
            <Card className="space-y-3">
              <Skeleton className="h-5 w-40" />
              {Array.from({ length: 5 }).map((_, index) => (
                <div className="space-y-1" key={index}>
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-2 w-full rounded-full" />
                </div>
              ))}
            </Card>
            <Card className="space-y-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-24 w-full rounded-xl" />
              <Skeleton className="h-11 w-full rounded-xl" />
            </Card>
          </div>
        </>
      ) : null}

      {error ? (
        <Card>
          <p className="text-sm text-[var(--color-danger)]">{error}</p>
        </Card>
      ) : null}

      {data ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card>
            <p className="metric-label">Active Patients</p>
            <p className="metric-value">{data.totals.activePatients}</p>
          </Card>
          <Card>
            <p className="metric-label">High Risk</p>
            <p className="metric-value text-[var(--color-danger)]">
              {data.totals.highRiskPatients}
            </p>
          </Card>
          <Card>
            <p className="metric-label">Avg Adherence</p>
            <p className="metric-value">{data.totals.avgAdherence}%</p>
          </Card>
          <Card>
            <p className="metric-label">Scheduled Follow-ups</p>
            <p className="metric-value">{data.totals.scheduledFollowUps}</p>
          </Card>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.35fr_1fr]">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[var(--color-ink)]">Trend Snapshot</h3>
            <Link className="text-sm text-[var(--color-brand)] hover:underline" href="/analytics">
              Deep dive
            </Link>
          </div>
          <div className="space-y-3">
            {data?.trend.map((point) => {
              const maxAppointments = Math.max(...(data?.trend ?? [{ appointments: 1 }]).map((entry) => entry.appointments));
              const width = (point.appointments / maxAppointments) * 100;

              return (
                <div className="space-y-1" key={point.label}>
                  <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
                    <span>{point.label}</span>
                    <span>{point.appointments} appointments</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--color-surface-alt)]">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-brand),var(--color-brand-strong))]"
                      style={{ width: `${Math.max(width, 8)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-[var(--color-ink)]">Priority Follow-up</h3>
          {spotlightPatient ? (
            <div className="mt-3 space-y-3">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  {spotlightPatient.fullName}
                </p>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {spotlightPatient.condition} • {spotlightPatient.assignedDoctor}
                </p>
                <p className="mt-2 text-xs text-[var(--color-muted)]">
                  Follow-up due {formatDate(spotlightPatient.nextFollowUpISO)}
                </p>
              </div>
              <Link href={`/patients/${spotlightPatient.id}`}>
                <Button className="w-full" variant="secondary">
                  Open Patient Profile
                </Button>
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-sm text-[var(--color-muted)]">No patient available.</p>
          )}
        </Card>
      </div>
    </section>
  );
}

