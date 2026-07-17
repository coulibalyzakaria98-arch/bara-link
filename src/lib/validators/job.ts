import { z } from "zod";

export const CONTRACT_TYPES = [
  "CDI",
  "CDD",
  "STAGE",
  "ALTERNANCE",
  "FREELANCE",
  "INTERIM",
] as const;

export const jobSchema = z
  .object({
    title: z.string().trim().min(3, "Titre trop court."),
    description: z.string().trim().min(20, "Décrivez le poste (20 caractères min.)."),
    sector: z.string().trim().optional(),
    location: z.string().trim().optional(),
    contractType: z.enum(CONTRACT_TYPES),
    remote: z.boolean().default(false),
    salaryMin: z.number().int().nonnegative().optional(),
    salaryMax: z.number().int().nonnegative().optional(),
    skills: z.array(z.string().trim()).default([]),
  })
  .refine(
    (d) => d.salaryMin == null || d.salaryMax == null || d.salaryMax >= d.salaryMin,
    { path: ["salaryMax"], message: "Le maximum doit être ≥ au minimum." },
  );

export type JobInput = z.infer<typeof jobSchema>;
