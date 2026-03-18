import type {
  AnalyticsApiResponse,
  AnalyticsRange,
  Patient,
  TrendPoint,
} from "@/lib/types";

const patients: Patient[] = [
  {
    id: "pt-1001",
    fullName: "Aarav Mehta",
    age: 61,
    gender: "Male",
    condition: "Type 2 Diabetes",
    riskLevel: "Moderate",
    adherenceScore: 84,
    lastVisitISO: "2026-03-08",
    nextFollowUpISO: "2026-03-22",
    assignedDoctor: "Dr. Isha Rao",
    status: "Stable",
    notes: "Glucose levels improving, continue current dosage.",
  },
  {
    id: "pt-1002",
    fullName: "Nisha Kapoor",
    age: 47,
    gender: "Female",
    condition: "Hypertension",
    riskLevel: "High",
    adherenceScore: 68,
    lastVisitISO: "2026-03-14",
    nextFollowUpISO: "2026-03-20",
    assignedDoctor: "Dr. Vivek Anand",
    status: "Needs Attention",
    notes: "Blood pressure spikes observed in evening readings.",
  },
  {
    id: "pt-1003",
    fullName: "Rehan Siddiqui",
    age: 34,
    gender: "Male",
    condition: "Asthma",
    riskLevel: "Low",
    adherenceScore: 92,
    lastVisitISO: "2026-03-03",
    nextFollowUpISO: "2026-04-01",
    assignedDoctor: "Dr. Aditi Sen",
    status: "Stable",
    notes: "No emergency episodes reported in last 6 weeks.",
  },
  {
    id: "pt-1004",
    fullName: "Priya Nair",
    age: 56,
    gender: "Female",
    condition: "Cardiac Recovery",
    riskLevel: "High",
    adherenceScore: 72,
    lastVisitISO: "2026-03-16",
    nextFollowUpISO: "2026-03-19",
    assignedDoctor: "Dr. Isha Rao",
    status: "Critical",
    notes: "Post-procedure activity restrictions reinforced.",
  },
  {
    id: "pt-1005",
    fullName: "Kabir Arora",
    age: 29,
    gender: "Male",
    condition: "Sleep Apnea",
    riskLevel: "Moderate",
    adherenceScore: 79,
    lastVisitISO: "2026-03-09",
    nextFollowUpISO: "2026-03-25",
    assignedDoctor: "Dr. Vivek Anand",
    status: "Needs Attention",
    notes: "CPAP compliance dropped this week.",
  },
  {
    id: "pt-1006",
    fullName: "Meera Deshpande",
    age: 73,
    gender: "Female",
    condition: "COPD",
    riskLevel: "High",
    adherenceScore: 65,
    lastVisitISO: "2026-03-12",
    nextFollowUpISO: "2026-03-18",
    assignedDoctor: "Dr. Aditi Sen",
    status: "Needs Attention",
    notes: "Breathing discomfort increased after mild infection.",
  },
  {
    id: "pt-1007",
    fullName: "Ishan Kulkarni",
    age: 41,
    gender: "Male",
    condition: "Obesity Management",
    riskLevel: "Moderate",
    adherenceScore: 76,
    lastVisitISO: "2026-03-07",
    nextFollowUpISO: "2026-03-24",
    assignedDoctor: "Dr. Neha Bhasin",
    status: "Stable",
    notes: "Nutrition plan compliance moderate, exercise consistency improving.",
  },
  {
    id: "pt-1008",
    fullName: "Sana Mirza",
    age: 52,
    gender: "Non-binary",
    condition: "Thyroid Disorder",
    riskLevel: "Low",
    adherenceScore: 88,
    lastVisitISO: "2026-03-01",
    nextFollowUpISO: "2026-03-29",
    assignedDoctor: "Dr. Neha Bhasin",
    status: "Stable",
    notes: "Medication response remains within expected range.",
  },
];

const analyticsTrendMap: Record<AnalyticsRange, TrendPoint[]> = {
  "7d": [
    { label: "Mon", appointments: 24, followUps: 17 },
    { label: "Tue", appointments: 22, followUps: 16 },
    { label: "Wed", appointments: 26, followUps: 19 },
    { label: "Thu", appointments: 21, followUps: 15 },
    { label: "Fri", appointments: 28, followUps: 20 },
    { label: "Sat", appointments: 18, followUps: 12 },
    { label: "Sun", appointments: 14, followUps: 10 },
  ],
  "30d": [
    { label: "W1", appointments: 132, followUps: 88 },
    { label: "W2", appointments: 145, followUps: 94 },
    { label: "W3", appointments: 151, followUps: 97 },
    { label: "W4", appointments: 164, followUps: 109 },
  ],
  "90d": [
    { label: "Jan", appointments: 522, followUps: 339 },
    { label: "Feb", appointments: 577, followUps: 371 },
    { label: "Mar", appointments: 605, followUps: 398 },
  ],
};

const totalsMap: Record<AnalyticsRange, AnalyticsApiResponse["totals"]> = {
  "7d": {
    activePatients: 184,
    highRiskPatients: 39,
    avgAdherence: 81,
    scheduledFollowUps: 126,
  },
  "30d": {
    activePatients: 612,
    highRiskPatients: 114,
    avgAdherence: 79,
    scheduledFollowUps: 418,
  },
  "90d": {
    activePatients: 1738,
    highRiskPatients: 334,
    avgAdherence: 77,
    scheduledFollowUps: 1121,
  },
};

export function getPatients(searchQuery?: string): Patient[] {
  if (!searchQuery) {
    return patients;
  }

  const normalized = searchQuery.toLowerCase();
  return patients.filter((patient) => {
    return (
      patient.fullName.toLowerCase().includes(normalized) ||
      patient.condition.toLowerCase().includes(normalized) ||
      patient.assignedDoctor.toLowerCase().includes(normalized)
    );
  });
}

export function getPatientById(patientId: string): Patient | null {
  return patients.find((patient) => patient.id === patientId) ?? null;
}

export function getAnalytics(range: AnalyticsRange): AnalyticsApiResponse {
  return {
    range,
    generatedAtISO: new Date().toISOString(),
    totals: totalsMap[range],
    trend: analyticsTrendMap[range],
    conditionDistribution: [
      { label: "Cardio", value: 31 },
      { label: "Metabolic", value: 24 },
      { label: "Respiratory", value: 18 },
      { label: "Recovery", value: 16 },
      { label: "Other", value: 11 },
    ],
  };
}
