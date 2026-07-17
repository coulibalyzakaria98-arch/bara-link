import type { Role } from "@prisma/client";

export const ROLE_LABELS: Record<Role, string> = {
  JEUNE: "Jeune",
  ENTREPRISE: "Entreprise",
  ENTREPRENEUR: "Entrepreneur",
  INVESTISSEUR: "Investisseur",
  MENTOR: "Mentor",
  ADMIN: "Administrateur",
};

/** Rôles qu'un visiteur peut choisir à l'inscription (ADMIN est réservé). */
export const SIGNUP_ROLES: Role[] = [
  "JEUNE",
  "ENTREPRISE",
  "ENTREPRENEUR",
  "INVESTISSEUR",
  "MENTOR",
];

/** Route du tableau de bord selon le rôle. */
export function dashboardPath(role: Role): string {
  return "/dashboard";
}
