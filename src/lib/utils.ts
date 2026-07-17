import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Fusionne des classes Tailwind de façon sûre. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formate un montant en francs CFA (XOF). */
export function formatCFA(amount?: number | null): string {
  if (amount == null) return "—";
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}

/** Affiche une fourchette de salaire. */
export function formatSalaryRange(min?: number | null, max?: number | null): string {
  if (min == null && max == null) return "Non précisé";
  if (min != null && max != null) return `${formatCFA(min)} – ${formatCFA(max)}`;
  return formatCFA(min ?? max);
}

/** Date relative simple en français (ex: "il y a 3 jours"). */
export function timeAgo(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
  const intervals: [number, string][] = [
    [31536000, "an"],
    [2592000, "mois"],
    [604800, "semaine"],
    [86400, "jour"],
    [3600, "heure"],
    [60, "minute"],
  ];
  for (const [secs, label] of intervals) {
    const count = Math.floor(seconds / secs);
    if (count >= 1) {
      const plural = count > 1 && label !== "mois" ? "s" : "";
      return `il y a ${count} ${label}${plural}`;
    }
  }
  return "à l'instant";
}
