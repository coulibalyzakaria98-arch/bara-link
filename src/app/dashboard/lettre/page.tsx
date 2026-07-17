import { requireUser } from "@/lib/auth/current-user";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function LetterPage() {
  const user = await requireUser();
  const youth = user.youth;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Lettre de motivation IA</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Générez rapidement une lettre personnalisée à partir de votre profil et d’une offre.
        </p>
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Génération assistée</h2>
              <p className="text-sm text-muted-foreground">L’IA s’appuie sur votre CV, vos compétences et l’offre ciblée.</p>
            </div>
            <Badge tone="accent">Prêt</Badge>
          </div>

          <div className="rounded-[var(--radius)] border border-border p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Exemple de résultat</p>
            <p className="mt-2">
              Bonjour, je souhaite vivement rejoindre votre entreprise afin d’apporter mes compétences en développement web, mon sens de l’organisation et ma motivation à apprendre.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link href="/dashboard/ia" className={buttonClasses("primary", "md")}>Générer une LM</Link>
            <Link href="/emplois" className={buttonClasses("outline", "md")}>Choisir une offre</Link>
          </div>

          <div className="rounded-[var(--radius)] bg-accent/10 p-4 text-sm text-foreground">
            <p className="font-semibold">Profil détecté</p>
            <p className="mt-2">
              {youth?.firstName} {youth?.lastName} · {youth?.skills?.slice(0, 4).join(", ") || "Compétences à compléter"}
            </p>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
