import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({
  className,
  label,
  error,
  id,
  ...props
}: InputProps) {
  return (
    <label className="block space-y-2" htmlFor={id}>
      <span className="text-sm font-medium text-[var(--color-muted)]">{label}</span>
      <input
        className={cn(
          "h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3 text-sm text-[var(--color-ink)] outline-none transition-all placeholder:text-[var(--color-muted)] focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-brand),white_65%)]",
          error ? "border-[var(--color-danger)]" : "",
          className,
        )}
        id={id}
        {...props}
      />
      {error ? <p className="text-xs text-[var(--color-danger)]">{error}</p> : null}
    </label>
  );
}

