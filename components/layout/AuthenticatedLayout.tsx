"use client";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import { AppShell } from "@/components/layout/AppShell";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

export function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { authReady, isAuthenticated } = useAuthGuard();

  if (!authReady) {
    return <LoadingScreen message="Verifying session..." />;
  }

  if (!isAuthenticated) {
    return <LoadingScreen message="Redirecting to login..." />;
  }

  return <AppShell>{children}</AppShell>;
}

