export type EntrepreneurProject = {
  id: string;
  name: string;
  sector: string;
  pitch: string;
  businessModel: string;
  fundingNeed: number;
};

export function getDefaultEntrepreneurProject(): EntrepreneurProject {
  return {
    id: "demo-project",
    name: "Projet Bara Link",
    sector: "IA / Services",
    pitch: "Une plateforme qui connecte les jeunes à des opportunités d’emploi, de formation et de financement.",
    businessModel: "Abonnement premium pour entreprises et services de mise en relation.",
    fundingNeed: 5000000,
  };
}
