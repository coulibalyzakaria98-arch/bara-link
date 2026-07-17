import type { EmployabilityProfile } from "@/features/ai";

export type Recommendation = {
  title: string;
  reason: string;
};

export function buildSkillRecommendations(profile: EmployabilityProfile): Recommendation[] {
  const recommendedSkills = ["Docker", "Git", "Kubernetes", "SQL", "Angular"];
  const current = new Set(profile.skills.map((skill) => skill.toLowerCase()));
  return recommendedSkills
    .filter((skill) => !current.has(skill.toLowerCase()))
    .slice(0, 3)
    .map((skill) => ({
      title: skill,
      reason: `Renforcez votre profil pour viser les postes les plus demandés`,
    }));
}

export function buildFormationRecommendations(profile: EmployabilityProfile): Recommendation[] {
  const recommended = [
    { title: "Docker Essentials", reason: "Très demandé pour les postes techniques" },
    { title: "Git Fundamentals", reason: "Base essentielle pour les équipes de développement" },
    { title: "Kubernetes Basics", reason: "Complète votre profil pour les postes cloud" },
  ];

  const missing = buildSkillRecommendations(profile);
  return recommended.filter((formation) => !missing.some((item) => item.title === formation.title));
}
