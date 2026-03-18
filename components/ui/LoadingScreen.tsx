interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({
  message = "Loading secure workspace...",
}: LoadingScreenProps) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="space-y-3 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[var(--color-brand-soft)] border-t-[var(--color-brand)]" />
        <p className="text-sm text-[var(--color-muted)]">{message}</p>
      </div>
    </div>
  );
}

