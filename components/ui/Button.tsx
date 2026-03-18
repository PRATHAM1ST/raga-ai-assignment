import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-brand)] text-white shadow-[0_12px_28px_-16px_rgba(15,118,110,0.9)] hover:bg-[var(--color-brand-strong)]",
  secondary:
    "bg-[var(--color-brand-soft)] text-[var(--color-brand-ink)] hover:bg-[color-mix(in_srgb,var(--color-brand-soft),white_10%)]",
  ghost:
    "bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)]",
  danger:
    "bg-[var(--color-danger)] text-white hover:bg-[color-mix(in_srgb,var(--color-danger),black_10%)]",
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variantClassMap[variant],
        className,
      )}
      type={type}
      {...props}
    />
  );
}

