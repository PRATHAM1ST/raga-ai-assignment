export function cn(...tokens: Array<string | false | null | undefined>): string {
  return tokens.filter(Boolean).join(" ");
}

export function formatDate(dateISO: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(new Date(dateISO));
}

export function toPercentage(value: number): string {
  return `${Math.round(value)}%`;
}
