"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AnalyticsRange, AppUser } from "@/lib/types";

export type PatientViewMode = "grid" | "list";

type NotificationState = NotificationPermission | "unsupported";

interface AppStore {
  authReady: boolean;
  authUser: AppUser | null;
  authError: string | null;
  patientViewMode: PatientViewMode;
  analyticsRange: AnalyticsRange;
  notificationsPermission: NotificationState;
  setAuthReady: (ready: boolean) => void;
  setAuthUser: (user: AppUser | null) => void;
  setAuthError: (message: string | null) => void;
  setPatientViewMode: (mode: PatientViewMode) => void;
  setAnalyticsRange: (range: AnalyticsRange) => void;
  setNotificationsPermission: (permission: NotificationState) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      authReady: false,
      authUser: null,
      authError: null,
      patientViewMode: "grid",
      analyticsRange: "30d",
      notificationsPermission: "default",
      setAuthReady: (ready) => set({ authReady: ready }),
      setAuthUser: (user) => set({ authUser: user }),
      setAuthError: (message) => set({ authError: message }),
      setPatientViewMode: (mode) => set({ patientViewMode: mode }),
      setAnalyticsRange: (range) => set({ analyticsRange: range }),
      setNotificationsPermission: (permission) =>
        set({ notificationsPermission: permission }),
    }),
    {
      name: "raga-health-ui-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        patientViewMode: state.patientViewMode,
        analyticsRange: state.analyticsRange,
        notificationsPermission: state.notificationsPermission,
      }),
    },
  ),
);
