import { cn } from "@/lib/utils";

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
}: ToggleSwitchProps) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3">
      <button
        aria-checked={checked}
        className={cn(
          "relative h-7 w-12 rounded-full transition-colors",
          checked ? "bg-[var(--color-brand)]" : "bg-[var(--color-surface-alt)]",
        )}
        onClick={() => onChange(!checked)}
        role="switch"
        type="button"
      >
        <span
          className={cn(
            "absolute top-1 h-5 w-5 rounded-full bg-white transition-transform",
            checked ? "translate-x-6" : "translate-x-1",
          )}
        />
      </button>
      <span className="text-sm font-medium text-[var(--color-muted)]">{label}</span>
    </label>
  );
}

