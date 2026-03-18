export type AnalyticsRange = "7d" | "30d" | "90d";

export type RiskLevel = "Low" | "Moderate" | "High";

export type PatientStatus = "Stable" | "Needs Attention" | "Critical";

export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender: "Male" | "Female" | "Non-binary";
  condition: string;
  riskLevel: RiskLevel;
  adherenceScore: number;
  lastVisitISO: string;
  nextFollowUpISO: string;
  assignedDoctor: string;
  status: PatientStatus;
  notes: string;
}

export interface PatientsApiResponse {
  patients: Patient[];
  total: number;
}

export interface PatientApiResponse {
  patient: Patient;
}

export interface TrendPoint {
  label: string;
  appointments: number;
  followUps: number;
}

export interface DistributionPoint {
  label: string;
  value: number;
}

export interface AnalyticsTotals {
  activePatients: number;
  highRiskPatients: number;
  avgAdherence: number;
  scheduledFollowUps: number;
}

export interface AnalyticsApiResponse {
  range: AnalyticsRange;
  generatedAtISO: string;
  totals: AnalyticsTotals;
  trend: TrendPoint[];
  conditionDistribution: DistributionPoint[];
}

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}
