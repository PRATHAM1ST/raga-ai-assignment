import Link from "next/link";
import { memo } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import type { Patient } from "@/lib/types";
import { RiskBadge } from "@/components/patients/RiskBadge";

interface PatientGridCardProps {
  patient: Patient;
}

function PatientGridCardBase({ patient }: PatientGridCardProps) {
  return (
    <Card className="space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-lg font-semibold text-[var(--color-ink)]">{patient.fullName}</p>
          <p className="text-xs text-[var(--color-muted)]">
            {patient.condition} • {patient.age} yrs
          </p>
        </div>
        <RiskBadge risk={patient.riskLevel} />
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-3 text-xs">
        <div>
          <p className="text-[var(--color-muted)]">Adherence</p>
          <p className="font-semibold text-[var(--color-ink)]">{patient.adherenceScore}%</p>
        </div>
        <div>
          <p className="text-[var(--color-muted)]">Next Follow-up</p>
          <p className="font-semibold text-[var(--color-ink)]">
            {formatDate(patient.nextFollowUpISO)}
          </p>
        </div>
      </div>

      <p className="text-sm text-[var(--color-muted)]">{patient.notes}</p>

      <Link href={`/patients/${patient.id}`}>
        <Button className="w-full" variant="secondary">
          View Details
        </Button>
      </Link>
    </Card>
  );
}

export const PatientGridCard = memo(PatientGridCardBase);
