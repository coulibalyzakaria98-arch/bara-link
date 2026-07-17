import Link from "next/link";
import { FileText, ExternalLink } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/current-user";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { APPLICATION_LABELS, APPLICATION_TONE } from "@/lib/labels";
import { timeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ApplicationsPage() {
  const user = await requireUser();
  const applications = await db.application.findMany({
    where: { applicantId: user.id },
    include: { job: { select: { id: true, title: true, company: { select: { name: true } } } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mes candidatures</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Suivez l’état de chaque candidature en un seul endroit.
        </p>
      </div>

      {applications.length === 0 ? (
        <Card>
          <CardBody className="flex flex-col items-center py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
              <FileText className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-semibold">Aucune candidature pour le moment</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Parcourez les offres et postulez à celles qui correspondent à votre profil.
            </p>
            <Link href="/emplois" className="mt-4 text-sm font-medium text-primary hover:underline">
              Voir les offres <ExternalLink className="ml-1 inline h-4 w-4" />
            </Link>
          </CardBody>
        </Card>
      ) : (
        <div className="space-y-3">
          {applications.map((application) => (
            <Card key={application.id}>
              <CardBody className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{application.job.title}</h3>
                    <Badge tone={APPLICATION_TONE[application.status]}> {APPLICATION_LABELS[application.status]} </Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{application.job.company.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Envoyée {timeAgo(application.createdAt)}</p>
                </div>
                <Link href={`/emplois/${application.job.id}`} className="text-sm font-medium text-primary hover:underline">
                  Voir l’offre
                </Link>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
