import type { EmployabilityProfile } from "@/features/ai";

export function calculateEmployabilityScore(profile: EmployabilityProfile): number {
  let score = 45;

  score += Math.min(profile.skills.length * 4, 20);
  score += Math.min(profile.languages.length * 3, 12);
  score += Math.min(profile.certifications.length * 4, 12);
  score += profile.experiences.length > 0 ? 8 : 0;
  score += profile.cvUrl ? 5 : 0;

  const levelBoost: Record<string, number> = {
    CEPE: 0,
    BEPC: 2,
    BAC: 6,
    BTS: 8,
    LICENCE: 10,
    MASTER: 12,
    DOCTORAT: 14,
    AUCUN: 0,
  };

  score += levelBoost[profile.educationLevel ?? "AUCUN"] ?? 0;
  return Math.min(100, Math.max(0, score));
}
