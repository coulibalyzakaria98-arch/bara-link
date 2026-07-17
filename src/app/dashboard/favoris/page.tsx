import Link from "next/link";
import { Bookmark, ExternalLink } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/current-user";
import { Card, CardBody } from "@/components/ui/card";
import { JobCard } from "@/components/jobs/job-card";

export const dynamic = "force-dynamic";

export default async function FavoritesPage() {
  const user = await requireUser();
  const savedJobs = await db.savedJob.findMany({
    where: { userId: user.id },
    include: { job: { include: { company: { select: { name: true } } } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Offres sauvegardées</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gardez un œil sur les opportunités qui vous intéressent.
        </p>
      </div>

      {savedJobs.length === 0 ? (
        <Card>
          <CardBody className="flex flex-col items-center py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
              <Bookmark className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-semibold">Aucune offre sauvegardée</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Sauvegardez les offres qui vous intéressent pour les retrouver plus tard.
            </p>
            <Link href="/emplois" className="mt-4 text-sm font-medium text-primary hover:underline">
              Explorer les offres <ExternalLink className="ml-1 inline h-4 w-4" />
            </Link>
          </CardBody>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {savedJobs.map(({ job }) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
