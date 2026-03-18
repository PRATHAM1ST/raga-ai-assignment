"use client";

import { useMemo, useState } from "react";
import { PatientGridCard } from "@/components/patients/PatientGridCard";
import { PatientsListTable } from "@/components/patients/PatientsListTable";
import { PatientsLoadingSkeleton } from "@/components/patients/PatientsLoadingSkeleton";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import { usePatientsData } from "@/hooks/usePatientsData";
import { useAppStore } from "@/store/app-store";

export default function PatientsModule() {
  const [search, setSearch] = useState("");
  const viewMode = useAppStore((state) => state.patientViewMode);
  const setViewMode = useAppStore((state) => state.setPatientViewMode);

  const { patients, isLoading, error } = usePatientsData(search);

  const hasPatients = useMemo(() => patients.length > 0, [patients]);

  return (
    <section className="space-y-4">
      <Card className="rounded-3xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Patient Details Module
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
              Care cohort directory
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Switch between grid and list to match your workflow context.
            </p>
          </div>

          <ToggleSwitch
            checked={viewMode === "grid"}
            label={viewMode === "grid" ? "Grid View" : "List View"}
            onChange={(isChecked) => setViewMode(isChecked ? "grid" : "list")}
          />
        </div>

        <div className="mt-4">
          <Input
            id="patient-search"
            label="Search patients"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, condition, or doctor"
            value={search}
          />
        </div>
      </Card>

      {isLoading ? <PatientsLoadingSkeleton /> : null}

      {error ? (
        <Card>
          <p className="text-sm text-[var(--color-danger)]">{error}</p>
        </Card>
      ) : null}

      {!isLoading && !error && !hasPatients ? (
        <Card>
          <p className="text-sm text-[var(--color-muted)]">No patients matched your search.</p>
        </Card>
      ) : null}

      {!isLoading && !error && hasPatients && viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {patients.map((patient) => (
            <PatientGridCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : null}

      {!isLoading && !error && hasPatients && viewMode === "list" ? (
        <PatientsListTable patients={patients} />
      ) : null}
    </section>
  );
}

