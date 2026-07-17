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
