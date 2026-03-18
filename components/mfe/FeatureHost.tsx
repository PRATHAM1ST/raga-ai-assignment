"use client";

import dynamic from "next/dynamic";
import { featureModuleRegistry, type FeatureModuleKey } from "@/features/registry";
import { Card } from "@/components/ui/Card";

interface FeatureHostProps {
  moduleKey: FeatureModuleKey;
  moduleProps?: Record<string, unknown>;
}

const featureComponents = {
  dashboard: dynamic(featureModuleRegistry.dashboard, {
    ssr: false,
    loading: () => (
      <Card>
        <p className="text-sm text-[var(--color-muted)]">Loading dashboard module...</p>
      </Card>
    ),
  }),
  analytics: dynamic(featureModuleRegistry.analytics, {
    ssr: false,
    loading: () => (
      <Card>
        <p className="text-sm text-[var(--color-muted)]">Loading analytics module...</p>
      </Card>
    ),
  }),
  patients: dynamic(featureModuleRegistry.patients, {
    ssr: false,
    loading: () => (
      <Card>
        <p className="text-sm text-[var(--color-muted)]">Loading patient module...</p>
      </Card>
    ),
  }),
  patientDetails: dynamic(featureModuleRegistry.patientDetails, {
    ssr: false,
    loading: () => (
      <Card>
        <p className="text-sm text-[var(--color-muted)]">Loading patient profile...</p>
      </Card>
    ),
  }),
};

export function FeatureHost({
  moduleKey,
  moduleProps = {},
}: FeatureHostProps) {
  const ActiveModule = featureComponents[moduleKey];
  return <ActiveModule {...moduleProps} />;
}

