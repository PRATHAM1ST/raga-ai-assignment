import type { ComponentType } from "react";

export type FeatureModuleKey =
  | "dashboard"
  | "analytics"
  | "patients"
  | "patientDetails";

type FeatureModule = ComponentType<Record<string, unknown>>;

type FeatureLoader = () => Promise<{ default: FeatureModule }>;

export const featureModuleRegistry: Record<FeatureModuleKey, FeatureLoader> = {
  dashboard: () =>
    import("@/features/dashboard/DashboardModule").then((module) => ({
      default: module.default as unknown as FeatureModule,
    })),
  analytics: () =>
    import("@/features/analytics/AnalyticsModule").then((module) => ({
      default: module.default as unknown as FeatureModule,
    })),
  patients: () =>
    import("@/features/patients/PatientsModule").then((module) => ({
      default: module.default as unknown as FeatureModule,
    })),
  patientDetails: () =>
    import("@/features/patients/PatientDetailsModule").then((module) => ({
      default: module.default as unknown as FeatureModule,
    })),
};
