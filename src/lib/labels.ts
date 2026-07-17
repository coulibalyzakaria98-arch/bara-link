import type {
  ContractType,
  ApplicationStatus,
  NotificationType,
} from "@prisma/client";

export const CONTRACT_LABELS: Record<ContractType, string> = {
  CDI: "CDI",
  CDD: "CDD",
  STAGE: "Stage",
  ALTERNANCE: "Alternance",
  FREELANCE: "Freelance",
  INTERIM: "Intérim",
};

export const APPLICATION_LABELS: Record<ApplicationStatus, string> = {
  ENVOYEE: "Envoyée",
  VUE: "Vue par le recruteur",
  PRESELECTION: "Présélection",
  ENTRETIEN: "Entretien",
  ACCEPTEE: "Acceptée",
  REFUSEE: "Refusée",
};

export const APPLICATION_TONE: Record<
  ApplicationStatus,
  "neutral" | "primary" | "accent" | "success" | "warning" | "danger"
> = {
  ENVOYEE: "neutral",
  VUE: "primary",
  PRESELECTION: "accent",
  ENTRETIEN: "warning",
  ACCEPTEE: "success",
  REFUSEE: "danger",
};

export const NOTIFICATION_LABELS: Record<NotificationType, string> = {
  NOUVELLE_OFFRE: "Nouvelle offre",
  CANDIDATURE: "Candidature",
  REPONSE_CANDIDATURE: "Réponse",
  ENTRETIEN: "Entretien",
  MENTORAT: "Mentorat",
  FORMATION: "Formation",
  SYSTEME: "Système",
};

export const SECTORS = [
  "Informatique / Numérique",
  "Commerce / Vente",
  "BTP / Construction",
  "Agriculture / Agroalimentaire",
  "Santé",
  "Éducation / Formation",
  "Finance / Banque",
  "Transport / Logistique",
  "Communication / Marketing",
  "Hôtellerie / Restauration",
  "Industrie",
  "Autre",
];
