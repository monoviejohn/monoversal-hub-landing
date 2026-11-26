"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
}

export function ProgressBar({ current, total, label }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-xs text-assessMuted">
        <span>{label ?? "Your profile"}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-brown-muted">
        <div
          className="progress-fill h-full rounded-full bg-orange"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
