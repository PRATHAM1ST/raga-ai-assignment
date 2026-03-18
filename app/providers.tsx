"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import { useAppStore } from "@/store/app-store";
import { ServiceWorkerBootstrap } from "@/components/notifications/ServiceWorkerBootstrap";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const setAuthReady = useAppStore.getState().setAuthReady;
    const setAuthUser = useAppStore.getState().setAuthUser;
    const setAuthError = useAppStore.getState().setAuthError;

    if (!isFirebaseConfigured || !auth) {
      setAuthUser(null);
      setAuthError(
        "Firebase is not configured yet. Add NEXT_PUBLIC_FIREBASE_* variables in .env.local.",
      );
      setAuthReady(true);
      return;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setAuthUser(
          user
            ? {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
              }
            : null,
        );
        setAuthError(null);
        setAuthReady(true);
      },
      (error) => {
        setAuthError(error.message);
        setAuthReady(true);
      },
    );

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <>
      <ServiceWorkerBootstrap />
      {children}
    </>
  );
}

