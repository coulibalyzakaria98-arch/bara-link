import { z } from "zod";

export const ROLES = [
  "JEUNE",
  "ENTREPRISE",
  "ENTREPRENEUR",
  "INVESTISSEUR",
  "MENTOR",
] as const;

export const loginSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
  password: z.string().min(1, "Mot de passe requis."),
});

export const registerSchema = z
  .object({
    role: z.enum(ROLES, { message: "Choisissez un type de compte." }),
    email: z.string().email("Adresse e-mail invalide."),
    password: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères."),
    // Individus (jeune, entrepreneur, mentor)
    firstName: z.string().trim().optional(),
    lastName: z.string().trim().optional(),
    // Organisations (entreprise, investisseur)
    organizationName: z.string().trim().optional(),
  })
  .superRefine((data, ctx) => {
    const isOrg = data.role === "ENTREPRISE" || data.role === "INVESTISSEUR";
    if (isOrg) {
      if (!data.organizationName || data.organizationName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["organizationName"],
          message: "Le nom de l'organisation est requis.",
        });
      }
    } else {
      if (!data.firstName || data.firstName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["firstName"],
          message: "Le prénom est requis.",
        });
      }
      if (!data.lastName || data.lastName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["lastName"],
          message: "Le nom est requis.",
        });
      }
    }
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
