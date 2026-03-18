"use client";

import { useEffect, useState } from "react";
import type { Patient, PatientsApiResponse } from "@/lib/types";
import { getJson } from "@/services/api-client";

export function usePatientsData(searchQuery: string): {
  patients: Patient[];
  isLoading: boolean;
  error: string | null;
} {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadPatients(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const search = searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : "";
        const response = await getJson<PatientsApiResponse>(`/api/patients${search}`);

        if (mounted) {
          setPatients(response.patients);
        }
      } catch (loadError) {
        if (mounted) {
          const message =
            loadError instanceof Error
              ? loadError.message
              : "Failed to load patients.";
          setError(message);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    void loadPatients();

    return () => {
      mounted = false;
    };
  }, [searchQuery]);

  return {
    patients,
    isLoading,
    error,
  };
}
