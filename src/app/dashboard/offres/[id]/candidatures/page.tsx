import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth/current-user";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { APPLICATION_LABELS, APPLICATION_TONE } from "@/lib/labels";
import { updateApplicationStatusForm } from "@/lib/actions/jobs";
import { timeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

export default async function JobApplicationsPage({ params }: { params: Params }) {
  const user = await requireRole(["ENTREPRISE"]);
  const { id } = await params;
  const job = await db.job.findFirst({
    where: { id, company: { userId: user.id } },
    include: { company: true },
  });
  if (!job) notFound();

  const applications = await db.application.findMany({
    where: { jobId: id },
    include: { applicant: { include: { youth: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Candidatures · {job.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gérez les candidats et changez l’état de chaque candidature.
        </p>
      </div>

      {applications.length === 0 ? (
        <Card>
          <CardBody className="py-12 text-center text-muted-foreground">
            Aucune candidature reçue pour cette offre.
          </CardBody>
        </Card>
      ) : (
        <div className="space-y-3">
          {applications.map((application) => (
            <Card key={application.id}>
              <CardBody className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">
                      {application.applicant.youth?.firstName} {application.applicant.youth?.lastName}
                    </h3>
                    <Badge tone={APPLICATION_TONE[application.status]}>
                      {APPLICATION_LABELS[application.status]}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{application.applicant.email}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Candidature reçue {timeAgo(application.createdAt)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["ENVOYEE", "VUE", "PRESELECTION", "ENTRETIEN", "ACCEPTEE", "REFUSEE"] as const).map((status) => (
                    <form key={status} action={updateApplicationStatusForm}>
                      <input type="hidden" name="applicationId" value={application.id} />
                      <input type="hidden" name="status" value={status} />
                      <Button type="submit" variant={application.status === status ? "primary" : "outline"} size="sm">
                        {APPLICATION_LABELS[status]}
                      </Button>
                    </form>
                  ))}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
