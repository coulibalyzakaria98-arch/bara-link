import { Card, CardBody, Badge } from "@/components/ui/card";
import { getDefaultEntrepreneurProject } from "@/features/entrepreneur";
import { buttonClasses } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function EntrepreneurDashboardPage() {
  const project = getDefaultEntrepreneurProject();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mon projet</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Structurez votre startup, votre pitch et vos besoins de financement.
        </p>
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">{project.name}</h2>
              <p className="text-sm text-muted-foreground">{project.sector}</p>
            </div>
            <Badge tone="accent">Projet prioritaire</Badge>
          </div>

          <div className="rounded-[var(--radius)] border border-border p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Pitch</p>
            <p className="mt-2">{project.pitch}</p>
          </div>

          <div className="rounded-[var(--radius)] border border-border p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Business Model</p>
            <p className="mt-2">{project.businessModel}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link href="/dashboard/ia" className={buttonClasses("primary", "md")}>Préparer mon pitch</Link>
            <Link href="/emplois" className={buttonClasses("outline", "md")}>Rechercher des financements</Link>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
