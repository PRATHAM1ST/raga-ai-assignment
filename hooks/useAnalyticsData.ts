"use client";

import { useEffect, useState } from "react";
import type { AnalyticsApiResponse, AnalyticsRange } from "@/lib/types";
import { getJson } from "@/services/api-client";

export function useAnalyticsData(range: AnalyticsRange): {
  data: AnalyticsApiResponse | null;
  isLoading: boolean;
  error: string | null;
} {
  const [data, setData] = useState<AnalyticsApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadData(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getJson<AnalyticsApiResponse>(
          `/api/analytics?range=${range}`,
        );

        if (mounted) {
          setData(response);
        }
      } catch (loadError) {
        if (mounted) {
          const message =
            loadError instanceof Error
              ? loadError.message
              : "Failed to load analytics.";
          setError(message);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      mounted = false;
    };
  }, [range]);

  return { data, isLoading, error };
}
