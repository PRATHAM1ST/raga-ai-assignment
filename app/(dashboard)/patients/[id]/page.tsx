import { FeatureHost } from "@/components/mfe/FeatureHost";

interface PatientDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PatientDetailPage({
  params,
}: PatientDetailPageProps) {
  const resolvedParams = await params;

  return (
    <FeatureHost
      moduleKey="patientDetails"
      moduleProps={{ patientId: resolvedParams.id }}
    />
  );
}

