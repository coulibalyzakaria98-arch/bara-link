import type { CurrentUser } from "@/lib/auth/current-user";

/** Nom affichable pour un utilisateur selon son rôle/profil. */
export function displayName(user: CurrentUser): string {
  if (user.youth) return `${user.youth.firstName} ${user.youth.lastName}`;
  if (user.entrepreneur)
    return `${user.entrepreneur.firstName} ${user.entrepreneur.lastName}`;
  if (user.mentor) return `${user.mentor.firstName} ${user.mentor.lastName}`;
  if (user.company) return user.company.name;
  if (user.investor) return user.investor.name;
  return user.email;
}

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}
