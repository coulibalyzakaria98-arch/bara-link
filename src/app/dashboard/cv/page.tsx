import { requireUser } from "@/lib/auth/current-user";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function CVPage() {
  const user = await requireUser();
  const youth = user.youth;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">CV IA</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Analysez votre CV et obtenez des recommandations concrètes pour l’améliorer.
        </p>
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Analyse de votre profil</h2>
              <p className="text-sm text-muted-foreground">Le CV devient interactif grâce à l’IA.</p>
            </div>
            <Badge tone="primary">92%</Badge>
          </div>

          <div className="rounded-[var(--radius)] border border-border p-4 text-sm text-muted-foreground">
            <p>Votre CV est très bon. Cependant, vous pouvez encore améliorer sa performance en :</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>ajoutant des chiffres concrets à vos expériences</li>
              <li>réduisant le texte trop long</li>
              <li>ajoutant votre GitHub et LinkedIn</li>
              <li>adaptant le CV à une offre ciblée</li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link href="/dashboard/ia" className={buttonClasses("primary", "md")}>Analyser mon CV</Link>
            <Link href="/dashboard/ia" className={buttonClasses("outline", "md")}>Optimiser avec IA</Link>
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
