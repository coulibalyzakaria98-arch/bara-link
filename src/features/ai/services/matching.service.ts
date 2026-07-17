import type { EmployabilityProfile, JobMatchProfile, MatchResult } from "@/features/ai";

export type MatchingWeights = {
  skills: number;
  experience: number;
  education: number;
  location: number;
  languages: number;
  certifications: number;
  availability: number;
};

export function buildMatchingWeights(): MatchingWeights {
  return {
    skills: 0.35,
    experience: 0.2,
    education: 0.15,
    location: 0.1,
    languages: 0.1,
    certifications: 0.05,
    availability: 0.05,
  };
}

export function calculateWeightedMatch(
  candidate: Pick<EmployabilityProfile, "skills" | "languages" | "certifications" | "experiences" | "educationLevel"> & { location?: string | null; availability?: string | null },
  job: JobMatchProfile & { remote?: boolean },
): MatchResult {
  const weights = buildMatchingWeights();
  const candidateSkills = new Set(candidate.skills.map((skill) => skill.toLowerCase()));
  const jobSkills = job.skills.map((skill) => skill.toLowerCase());

  const overlap = jobSkills.filter((skill) => candidateSkills.has(skill)).length;
  const skillsScore = jobSkills.length > 0 ? (overlap / jobSkills.length) * 100 : 0;
  const experienceScore = candidate.experiences.length > 0 ? 80 : 45;
  const educationScore = candidate.educationLevel && ["BAC", "BTS", "LICENCE", "MASTER", "DOCTORAT"].includes(candidate.educationLevel) ? 85 : 60;
  const locationScore = candidate.location && job.location && candidate.location.toLowerCase() === job.location.toLowerCase() ? 100 : 70;
  const languagesScore = candidate.languages.length > 0 ? 75 : 50;
  const certificationsScore = candidate.certifications.length > 0 ? 85 : 50;
  const availabilityScore = candidate.availability ? 85 : 60;

  const score = Math.round(
    skillsScore * weights.skills +
      experienceScore * weights.experience +
      educationScore * weights.education +
      locationScore * weights.location +
      languagesScore * weights.languages +
      certificationsScore * weights.certifications +
      availabilityScore * weights.availability,
  );

  const reasons = [
    `Compétences : ${overlap}/${jobSkills.length} alignées`,
    candidate.experiences.length > 0 ? "Expérience disponible dans le profil" : "Ajoutez une expérience pour renforcer le score",
    candidate.educationLevel ? `Niveau d’étude : ${candidate.educationLevel}` : "Ajoutez votre niveau d’études",
  ];

  const missingSkills = jobSkills.filter((skill) => !candidateSkills.has(skill));

  return {
    score: Math.min(100, score),
    reasons,
    missingSkills,
  };
}
