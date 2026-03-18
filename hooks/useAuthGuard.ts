"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppStore } from "@/store/app-store";

export function useAuthGuard(): {
  authReady: boolean;
  isAuthenticated: boolean;
} {
  const authReady = useAppStore((state) => state.authReady);
  const authUser = useAppStore((state) => state.authUser);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!authReady) {
      return;
    }

    if (!authUser) {
      const nextParam = encodeURIComponent(pathname || "/dashboard");
      router.replace(`/login?next=${nextParam}`);
    }
  }, [authReady, authUser, pathname, router]);

  return {
    authReady,
    isAuthenticated: Boolean(authUser),
  };
}
