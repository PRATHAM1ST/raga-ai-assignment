"use client";

import { useAppStore } from "@/store/app-store";

interface NotificationPayload {
  title: string;
  body: string;
  url: string;
}

function canUseNotifications(): boolean {
  return typeof window !== "undefined" && "Notification" in window;
}

async function postToServiceWorker(payload: NotificationPayload): Promise<boolean> {
  if (!("serviceWorker" in navigator)) {
    return false;
  }

  try {
    const registration = await navigator.serviceWorker.ready;

    if (!registration.active) {
      return false;
    }

    registration.active.postMessage({
      type: "SHOW_LOCAL_NOTIFICATION",
      payload,
    });
    return true;
  } catch {
    return false;
  }
}

export async function requestNotificationPermission(): Promise<
  NotificationPermission | "unsupported"
> {
  if (!canUseNotifications()) {
    useAppStore.getState().setNotificationsPermission("unsupported");
    return "unsupported";
  }

  const currentPermission = Notification.permission;

  if (currentPermission === "granted" || currentPermission === "denied") {
    useAppStore.getState().setNotificationsPermission(currentPermission);
    return currentPermission;
  }

  const permission = await Notification.requestPermission();
  useAppStore.getState().setNotificationsPermission(permission);
  return permission;
}

export async function sendFollowUpNotification(
  patientName: string,
): Promise<{ ok: boolean; message: string }> {
  const permission = await requestNotificationPermission();

  if (permission !== "granted") {
    return {
      ok: false,
      message: "Notification permission is not granted yet.",
    };
  }

  const payload: NotificationPayload = {
    title: "Follow-up Reminder",
    body: `Please review ${patientName}'s follow-up plan before shift handover.`,
    url: "/patients",
  };

  const serviceWorkerPosted = await postToServiceWorker(payload);

  if (!serviceWorkerPosted) {
    new Notification(payload.title, {
      body: payload.body,
      tag: "follow-up-reminder",
    });
  }

  return {
    ok: true,
    message: "Reminder notification sent.",
  };
}
