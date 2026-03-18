import { type FirebaseError } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "@/lib/firebase";

export async function loginWithEmailAndPassword(
  email: string,
  password: string,
): Promise<void> {
  if (!isFirebaseConfigured || !auth) {
    throw new Error(
      "Firebase is not configured. Add the NEXT_PUBLIC_FIREBASE_* variables in .env.local.",
    );
  }

  await signInWithEmailAndPassword(auth, email, password);
}

export async function createAccountWithEmailAndPassword(
  email: string,
  password: string,
): Promise<void> {
  if (!isFirebaseConfigured || !auth) {
    throw new Error(
      "Firebase is not configured. Add the NEXT_PUBLIC_FIREBASE_* variables in .env.local.",
    );
  }

  await createUserWithEmailAndPassword(auth, email, password);
}

export async function logoutCurrentUser(): Promise<void> {
  if (!auth) {
    return;
  }

  await signOut(auth);
}

export function mapAuthError(error: unknown): string {
  const fallback = "Authentication failed. Please verify your details and retry.";

  if (!error || typeof error !== "object") {
    return fallback;
  }

  const maybeFirebaseError = error as FirebaseError;

  switch (maybeFirebaseError.code) {
    case "auth/configuration-not-found":
      return "Firebase Auth is not fully configured for this project. Enable Email/Password sign-in in Firebase Console -> Authentication -> Sign-in method.";
    case "auth/operation-not-allowed":
      return "Email/Password sign-in is disabled for this Firebase project. Enable it in Firebase Console -> Authentication -> Sign-in method.";
    case "auth/email-already-in-use":
      return "This email is already registered. Sign in instead or use a different email.";
    case "auth/weak-password":
      return "Use a stronger password with at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/invalid-credential":
      return "Email or password is incorrect.";
    case "auth/user-disabled":
      return "This account is disabled. Contact your administrator.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error while contacting Firebase. Check your internet connection.";
    default:
      return maybeFirebaseError.message || fallback;
  }
}
