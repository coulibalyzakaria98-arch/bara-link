import { requireUser } from "@/lib/auth/current-user";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { parseCvText } from "@/features/ai/utils";

export const dynamic = "force-dynamic";

export default async function CVAnalysePage() {
  const user = await requireUser();
  const sampleText = `Zakaria Diop
zdiop@example.com
+225 07 77 77 77
Compétences: React, Node.js, SQL, Docker
Expérience: Développeur full-stack chez Acme
Diplômes: Licence Informatique
Langues: Français, Anglais
Certifications: AWS Cloud Practitioner`;

  const parsed = parseCvText(sampleText);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analyse automatique du CV</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Préparez l’extraction de données structurée à partir du CV déposé par l’utilisateur.
        </p>
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Résultat d’extraction</h2>
              <p className="text-sm text-muted-foreground">Ce service est prêt à être branché à un dépôt de CV réel.</p>
            </div>
            <Badge tone="accent">Prêt</Badge>
          </div>

          <div className="rounded-[var(--radius)] border border-border p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Informations extraites</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Nom : {parsed.name || "À renseigner"}</li>
              <li>Email : {parsed.email || "À renseigner"}</li>
              <li>Téléphone : {parsed.phone || "À renseigner"}</li>
              <li>Compétences : {parsed.skills.join(", ") || "Aucune"}</li>
            </ul>
          </div>

          <div className="rounded-[var(--radius)] bg-primary/5 p-4 text-sm text-foreground">
            <p className="font-semibold">Prochaine étape</p>
            <p className="mt-2">Connecter ce service à l’upload PDF/DOCX et remplir automatiquement le profil utilisateur.</p>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
