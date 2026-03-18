"use client";

import { useEffect } from "react";

export function ServiceWorkerBootstrap(): null {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    navigator.serviceWorker.register("/health-sw.js").catch(() => {
      // Registration failures are non-fatal for core application usage.
    });
  }, []);

  return null;
}
