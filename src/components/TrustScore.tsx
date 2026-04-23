"use client";

interface TrustScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export default function TrustScore({ score, size = "md" }: TrustScoreProps) {
  const color =
    score >= 75
      ? "text-[var(--trust-high)]"
      : score >= 60
        ? "text-[var(--trust-mid)]"
        : "text-[var(--trust-low)]";

  const ringColor =
    score >= 75
      ? "border-[var(--trust-high)]/30"
      : score >= 60
        ? "border-[var(--trust-mid)]/30"
        : "border-[var(--trust-low)]/30";

  const glowColor =
    score >= 75
      ? "shadow-[var(--trust-high)]/10"
      : score >= 60
        ? "shadow-[var(--trust-mid)]/10"
        : "shadow-[var(--trust-low)]/10";

  const label =
    score >= 80
      ? "Highly Trusted"
      : score >= 70
        ? "Mostly Trusted"
        : score >= 60
          ? "Moderate"
          : score >= 50
            ? "Caution"
            : "Low Trust";

  const dims =
    size === "lg"
      ? "w-[72px] h-[72px] text-2xl"
      : size === "sm"
        ? "w-10 h-10 text-xs"
        : "w-14 h-14 text-lg";

  const progress = score;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative">
        {/* Ring */}
        <svg className={`${dims} -rotate-90`} viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="6"
          />
          {/* Progress arc */}
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={
              score >= 75
                ? "var(--trust-high)"
                : score >= 60
                  ? "var(--trust-mid)"
                  : "var(--trust-low)"
            }
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 42}`}
            strokeDashoffset={`${2 * Math.PI * 42 * (1 - progress / 100)}`}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        {/* Score number */}
        <div className={`absolute inset-0 ${dims} flex items-center justify-center`}>
          <span className={`font-bold ${color}`}>{score}</span>
        </div>
      </div>
      <span className={`text-[9px] uppercase tracking-[0.15em] ${color} font-medium`}>
        {label}
      </span>
    </div>
  );
}
