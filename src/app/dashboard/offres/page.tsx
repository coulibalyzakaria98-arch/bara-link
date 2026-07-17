import Link from "next/link";
import { Building2, PlusCircle, Eye } from "lucide-react";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth/current-user";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
import { CONTRACT_LABELS } from "@/lib/labels";
import { timeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ManageJobsPage() {
  const user = await requireRole(["ENTREPRISE"]);
  const company = await db.companyProfile.findUnique({ where: { userId: user.id } });
  if (!company) {
    return (
      <Card>
        <CardBody className="py-12 text-center">
          <h2 className="font-semibold">Completez votre profil entreprise</h2>
          <p className="mt-2 text-sm text-muted-foreground">Avant de publier une offre, merci de finaliser votre profil.</p>
          <Link href="/dashboard/profil" className={`mt-4 ${buttonClasses("primary", "md")}`}>
            Compléter le profil
          </Link>
        </CardBody>
      </Card>
    );
  }

  const jobs = await db.job.findMany({
    where: { companyId: company.id },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mes offres</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gérez vos publications, leurs statuts et les candidatures associées.
          </p>
        </div>
        <Link href="/dashboard/offres/nouvelle" className={buttonClasses("primary", "md")}>
          <PlusCircle className="h-4 w-4" /> Publier une offre
        </Link>
      </div>

      {jobs.length === 0 ? (
        <Card>
          <CardBody className="flex flex-col items-center py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
              <Building2 className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-semibold">Aucune offre publiée</h2>
            <p className="mt-2 text-sm text-muted-foreground">Publiez votre première offre pour commencer à recruter.</p>
          </CardBody>
        </Card>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <Card key={job.id}>
              <CardBody className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{job.title}</h3>
                    <Badge tone={job.status === "PUBLIEE" ? "success" : "neutral"}>{job.status}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{job.location ?? "Lieu non précisé"}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {CONTRACT_LABELS[job.contractType]} · Publiée {timeAgo(job.publishedAt)}
                  </p>
                </div>
                <Link href={`/dashboard/offres/${job.id}/candidatures`} className="text-sm font-medium text-primary hover:underline">
                  <Eye className="mr-1 inline h-4 w-4" /> Voir candidatures
                </Link>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
