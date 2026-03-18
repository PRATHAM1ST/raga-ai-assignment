import { AuthenticatedLayout } from "@/components/layout/AuthenticatedLayout";

export default function SecureAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthenticatedLayout>{children}</AuthenticatedLayout>;
}

