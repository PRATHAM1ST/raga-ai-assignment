"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { isFirebaseConfigured } from "@/lib/firebase";
import {
  createAccountWithEmailAndPassword,
  loginWithEmailAndPassword,
  mapAuthError,
} from "@/services/auth";
import { useAppStore } from "@/store/app-store";

const authSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z
    .string()
    .min(1, "Password is required.")
    .min(6, "Password must be at least 6 characters."),
  confirmPassword: z.string().optional(),
});

type AuthFormValues = z.infer<typeof authSchema>;
type AuthMode = "signin" | "signup";

interface LoginFormProps {
  nextPath?: string;
}

export function LoginForm({ nextPath = "/dashboard" }: LoginFormProps) {
  const [authMode, setAuthMode] = useState<AuthMode>("signin");

  const authReady = useAppStore((state) => state.authReady);
  const authUser = useAppStore((state) => state.authUser);
  const authError = useAppStore((state) => state.authError);
  const setAuthError = useAppStore((state) => state.setAuthError);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onBlur",
  });

  useEffect(() => {
    if (authReady && authUser) {
      router.replace(nextPath);
    }
  }, [authReady, authUser, nextPath, router]);

  async function onSubmit(values: AuthFormValues): Promise<void> {
    setAuthError(null);
    const normalizedEmail = values.email.trim();

    try {
      if (authMode === "signup") {
        const normalizedConfirmPassword = values.confirmPassword?.trim() ?? "";

        if (!normalizedConfirmPassword) {
          setError("confirmPassword", {
            type: "manual",
            message: "Please confirm your password.",
          });
          return;
        }

        if (values.password !== normalizedConfirmPassword) {
          setError("confirmPassword", {
            type: "manual",
            message: "Passwords do not match.",
          });
          return;
        }

        await createAccountWithEmailAndPassword(normalizedEmail, values.password);
      } else {
        await loginWithEmailAndPassword(normalizedEmail, values.password);
      }

      router.replace(nextPath);
    } catch (error) {
      setAuthError(mapAuthError(error));
    }
  }

  function onModeChange(nextMode: AuthMode): void {
    setAuthMode(nextMode);
    setAuthError(null);
    clearErrors("confirmPassword");
  }

  const emailField = register("email", {
    onChange: () => setAuthError(null),
  });
  const passwordField = register("password", {
    onChange: () => setAuthError(null),
  });
  const confirmPasswordField = register("confirmPassword", {
    onChange: () => {
      setAuthError(null);
      clearErrors("confirmPassword");
    },
  });

  return (
    <Card className="w-full max-w-md rounded-3xl p-6 md:p-7">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
          {authMode === "signin" ? "Secure Sign In" : "Create Secure Account"}
        </p>
        <h1 className="text-2xl font-bold text-[var(--color-ink)]">
          {authMode === "signin" ? "Welcome to RagaCare Hub" : "Start with RagaCare Hub"}
        </h1>
        <p className="text-sm text-[var(--color-muted)]">
          {authMode === "signin"
            ? "Sign in with your Firebase account to access analytics and patient workflows."
            : "Create your Firebase account to access analytics and patient workflows."}
        </p>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-[var(--color-surface-alt)] p-1">
        <button
          className={`h-9 rounded-lg text-sm font-semibold transition-colors ${
            authMode === "signin"
              ? "bg-white text-[var(--color-ink)] shadow-sm"
              : "text-[var(--color-muted)]"
          }`}
          onClick={() => onModeChange("signin")}
          type="button"
        >
          Sign in
        </button>
        <button
          className={`h-9 rounded-lg text-sm font-semibold transition-colors ${
            authMode === "signup"
              ? "bg-white text-[var(--color-ink)] shadow-sm"
              : "text-[var(--color-muted)]"
          }`}
          onClick={() => onModeChange("signup")}
          type="button"
        >
          Sign up
        </button>
      </div>

      {!isFirebaseConfigured ? (
        <div className="mb-4 rounded-xl border border-[var(--color-danger)]/35 bg-[color-mix(in_srgb,var(--color-danger),white_90%)] p-3 text-xs text-[var(--color-danger)]">
          Firebase configuration is missing. Add NEXT_PUBLIC_FIREBASE_* values to .env.local.
        </div>
      ) : null}

      {authError ? (
        <div className="mb-4 rounded-xl border border-[var(--color-danger)]/35 bg-[color-mix(in_srgb,var(--color-danger),white_90%)] p-3 text-sm text-[var(--color-danger)]">
          {authError}
        </div>
      ) : null}

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input
          autoComplete="email"
          error={errors.email?.message}
          id="email"
          label="Work Email"
          placeholder="clinician@hospital.com"
          type="email"
          {...emailField}
        />

        <Input
          autoComplete={authMode === "signin" ? "current-password" : "new-password"}
          error={errors.password?.message}
          id="password"
          label="Password"
          placeholder="Your secure password"
          type="password"
          {...passwordField}
        />

        {authMode === "signup" ? (
          <Input
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            id="confirm-password"
            label="Confirm Password"
            placeholder="Re-enter your password"
            type="password"
            {...confirmPasswordField}
          />
        ) : null}

        <Button
          className="w-full"
          disabled={isSubmitting || !isFirebaseConfigured}
          type="submit"
          variant="primary"
        >
          {isSubmitting
            ? authMode === "signin"
              ? "Signing in..."
              : "Creating account..."
            : authMode === "signin"
              ? "Sign in"
              : "Create account"}
        </Button>
      </form>

      <p className="mt-4 text-center text-xs text-[var(--color-muted)]">
        {authMode === "signin" ? "New here?" : "Already have an account?"}{" "}
        <button
          className="font-semibold text-[var(--color-brand)] hover:underline"
          onClick={() => onModeChange(authMode === "signin" ? "signup" : "signin")}
          type="button"
        >
          {authMode === "signin" ? "Create an account" : "Sign in"}
        </button>
      </p>
    </Card>
  );
}

