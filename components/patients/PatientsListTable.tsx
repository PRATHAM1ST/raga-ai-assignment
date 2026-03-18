import Link from "next/link";
import { memo } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RiskBadge } from "@/components/patients/RiskBadge";
import { formatDate } from "@/lib/utils";
import type { Patient } from "@/lib/types";

interface PatientsListTableProps {
  patients: Patient[];
}

function PatientsListTableBase({ patients }: PatientsListTableProps) {
  return (
    <Card className="overflow-x-auto">
      <table className="min-w-[760px] w-full text-left text-sm">
        <thead>
          <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            <th className="px-2 py-3">Patient</th>
            <th className="px-2 py-3">Condition</th>
            <th className="px-2 py-3">Risk</th>
            <th className="px-2 py-3">Adherence</th>
            <th className="px-2 py-3">Next Follow-up</th>
            <th className="px-2 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr className="border-b border-[var(--color-border)] last:border-0" key={patient.id}>
              <td className="px-2 py-3">
                <p className="font-semibold text-[var(--color-ink)]">{patient.fullName}</p>
                <p className="text-xs text-[var(--color-muted)]">{patient.assignedDoctor}</p>
              </td>
              <td className="px-2 py-3 text-[var(--color-muted)]">{patient.condition}</td>
              <td className="px-2 py-3">
                <RiskBadge risk={patient.riskLevel} />
              </td>
              <td className="px-2 py-3 text-[var(--color-ink)]">{patient.adherenceScore}%</td>
              <td className="px-2 py-3 text-[var(--color-muted)]">
                {formatDate(patient.nextFollowUpISO)}
              </td>
              <td className="px-2 py-3">
                <Link href={`/patients/${patient.id}`}>
                  <Button className="h-9 rounded-lg px-3" variant="ghost">
                    Open
                  </Button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export const PatientsListTable = memo(PatientsListTableBase);
