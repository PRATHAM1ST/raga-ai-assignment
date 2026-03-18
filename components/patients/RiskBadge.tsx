import type { RiskLevel } from "@/lib/types";

interface RiskBadgeProps {
  risk: RiskLevel;
}

const riskClassMap: Record<RiskLevel, string> = {
  Low: "bg-[color-mix(in_srgb,var(--color-brand),white_82%)] text-[var(--color-brand-ink)]",
  Moderate:
    "bg-[color-mix(in_srgb,var(--color-accent),white_82%)] text-[color-mix(in_srgb,var(--color-accent),black_35%)]",
  High: "bg-[color-mix(in_srgb,var(--color-danger),white_86%)] text-[var(--color-danger)]",
};

export function RiskBadge({ risk }: RiskBadgeProps) {
  return (
    <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${riskClassMap[risk]}`}>
      {risk}
    </span>
  );
}
