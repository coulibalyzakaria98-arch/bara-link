export type EmployabilityProfile = {
  skills: string[];
  languages: string[];
  certifications: string[];
  experiences: Array<{ title?: string | null; company?: string | null }>;
  cvUrl?: string | null;
  educationLevel?: string | null;
};

export type JobMatchProfile = {
  title?: string | null;
  skills: string[];
  location?: string | null;
  sector?: string | null;
};

export type MatchResult = {
  score: number;
  reasons: string[];
  missingSkills: string[];
};

export function calculateEmployabilityScore(profile: EmployabilityProfile): number {
  let score = 45;

  score += Math.min(profile.skills.length * 5, 20);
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

export function calculateJobMatch(
  candidate: Pick<EmployabilityProfile, "skills" | "languages" | "educationLevel"> & { location?: string | null },
  job: JobMatchProfile,
): number {
  const candidateSkills = new Set(candidate.skills.map((skill) => skill.toLowerCase()));
  const jobSkills = job.skills.map((skill) => skill.toLowerCase());
  const overlap = jobSkills.filter((skill) => candidateSkills.has(skill)).length;
  const overlapRatio = jobSkills.length > 0 ? overlap / jobSkills.length : 0;
  const locationBonus = candidate.location && job.location && candidate.location.toLowerCase() === job.location.toLowerCase() ? 8 : 0;
  const educationBonus = candidate.educationLevel && ["BAC", "BTS", "LICENCE", "MASTER", "DOCTORAT"].includes(candidate.educationLevel) ? 8 : 0;
  const raw = Math.round(55 + overlapRatio * 30 + locationBonus + educationBonus);
  return Math.min(100, Math.max(0, raw));
}

export function buildJobMatchResult(
  candidate: Pick<EmployabilityProfile, "skills" | "languages" | "educationLevel"> & { location?: string | null },
  job: JobMatchProfile,
): MatchResult {
  const score = calculateJobMatch(candidate, job);
  const candidateSkills = new Set(candidate.skills.map((skill) => skill.toLowerCase()));
  const jobSkills = job.skills.map((skill) => skill.toLowerCase());
  const missingSkills = jobSkills.filter((skill) => !candidateSkills.has(skill));

  const reasons = [
    score >= 85 ? "Le profil couvre bien les compétences clés du poste." : "Le profil couvre partiellement les exigences du poste.",
    candidate.location && job.location && candidate.location.toLowerCase() === job.location.toLowerCase()
      ? "La localisation correspond à votre recherche."
      : "La localisation peut être un facteur à ajuster.",
  ];

  return { score, reasons, missingSkills };
}
