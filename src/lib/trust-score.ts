/**
 * Trust Score helper (MVP heuristic).
 * In production this is computed server-side from live sentiment data.
 * For MVP we already store pre-calculated scores in mock-database.
 * This utility provides colour & label helpers.
 */

export function trustColor(score: number): string {
  if (score >= 75) return "text-[var(--trust-high)]";
  if (score >= 60) return "text-[var(--trust-mid)]";
  return "text-[var(--trust-low)]";
}

export function trustBg(score: number): string {
  if (score >= 75) return "bg-[var(--trust-high)]";
  if (score >= 60) return "bg-[var(--trust-mid)]";
  return "bg-[var(--trust-low)]";
}

export function trustLabel(score: number): string {
  if (score >= 80) return "Highly Trustworthy";
  if (score >= 70) return "Mostly Trustworthy";
  if (score >= 60) return "Moderate Trust";
  if (score >= 50) return "Use Caution";
  return "Low Trust";
}

export function trustBarWidth(score: number): string {
  return `${score}%`;
}
