"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/shared/Skeleton";
import type { Patient, PatientApiResponse } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { getJson } from "@/services/api-client";
import { sendFollowUpNotification } from "@/services/notifications";

interface PatientDetailsModuleProps {
  patientId: string;
}

export default function PatientDetailsModule({
  patientId,
}: PatientDetailsModuleProps) {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadPatient(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getJson<PatientApiResponse>(`/api/patients/${patientId}`);

        if (mounted) {
          setPatient(response.patient);
        }
      } catch (loadError) {
        if (mounted) {
          const message =
            loadError instanceof Error
              ? loadError.message
              : "Failed to load patient profile.";
          setError(message);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    void loadPatient();

    return () => {
      mounted = false;
    };
  }, [patientId]);

  async function notifyCareTeam(): Promise<void> {
    if (!patient) {
      return;
    }

    const response = await sendFollowUpNotification(patient.fullName);
    setNotificationMessage(response.message);
  }

  if (isLoading) {
    return (
      <section className="space-y-4">
        <Card className="rounded-3xl space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-8 w-52" />
          <Skeleton className="h-4 w-60" />
        </Card>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_1fr]">
          <Card className="space-y-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-20 w-full" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Skeleton className="h-16 w-full rounded-xl" />
              <Skeleton className="h-16 w-full rounded-xl" />
            </div>
          </Card>

          <Card className="space-y-3">
            <Skeleton className="h-5 w-36" />
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton className="h-12 w-full rounded-xl" key={index} />
            ))}
          </Card>
        </div>
      </section>
    );
  }

  if (error || !patient) {
    return (
      <Card>
        <p className="text-sm text-[var(--color-danger)]">{error ?? "Patient not found."}</p>
        <Link className="mt-3 inline-block" href="/patients">
          <Button variant="secondary">Back to Patients</Button>
        </Link>
      </Card>
    );
  }

  return (
    <section className="space-y-4">
      <Card className="rounded-3xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Patient Profile
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
              {patient.fullName}
            </h2>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              {patient.condition} • {patient.age} yrs • {patient.gender}
            </p>
          </div>

          <div className="flex gap-2">
            <Button onClick={notifyCareTeam} variant="secondary">
              Notify Care Team
            </Button>
            <Link href="/patients">
              <Button variant="ghost">Back</Button>
            </Link>
          </div>
        </div>

        {notificationMessage ? (
          <p className="mt-3 text-sm text-[var(--color-brand-ink)]">{notificationMessage}</p>
        ) : null}
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_1fr]">
        <Card>
          <h3 className="text-lg font-semibold text-[var(--color-ink)]">Clinical Notes</h3>
          <p className="mt-3 text-sm text-[var(--color-muted)]">{patient.notes}</p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Assigned Doctor
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">
                {patient.assignedDoctor}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Care Status
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">
                {patient.status}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-[var(--color-ink)]">Follow-up Summary</h3>
          <ul className="mt-3 space-y-3 text-sm text-[var(--color-muted)]">
            <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              Last visit: {formatDate(patient.lastVisitISO)}
            </li>
            <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              Next follow-up: {formatDate(patient.nextFollowUpISO)}
            </li>
            <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              Medication adherence: {patient.adherenceScore}%
            </li>
            <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3">
              Risk level: {patient.riskLevel}
            </li>
          </ul>
        </Card>
      </div>
    </section>
  );
}

