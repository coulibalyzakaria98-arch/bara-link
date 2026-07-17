import { requireUser } from "@/lib/auth/current-user";
import { db } from "@/lib/db";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { buildFormationRecommendations } from "@/features/ai/services/recommendation.service";
import { calculateEmployabilityScore } from "@/features/ai/services/employability.service";

export const dynamic = "force-dynamic";

export default async function RecommendationsPage() {
  const user = await requireUser();
  const youth = user.youth;

  const normalizedExperiences = Array.isArray(youth?.experiences)
    ? youth.experiences.filter((item): item is { title?: string | null; company?: string | null } => typeof item === "object" && item !== null)
    : [];

  const score = youth
    ? calculateEmployabilityScore({
        skills: youth.skills ?? [],
        languages: youth.languages ?? [],
        certifications: youth.certifications ?? [],
        experiences: normalizedExperiences,
        cvUrl: youth.cvUrl,
        educationLevel: youth.educationLevel,
      })
    : 0;

  const recommendations = youth
    ? buildFormationRecommendations({
        skills: youth.skills ?? [],
        languages: youth.languages ?? [],
        certifications: youth.certifications ?? [],
        experiences: normalizedExperiences,
        cvUrl: youth.cvUrl,
        educationLevel: youth.educationLevel,
      })
    : [];

  const jobs = await db.job.findMany({
    where: { status: "PUBLIEE" },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Recommandations</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Recevez des formations et des opportunités adaptées à votre profil.
        </p>
      </div>

      <Card>
        <CardBody className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Score d’employabilité</h2>
              <p className="text-sm text-muted-foreground">Votre score actuel est de {score}/100.</p>
            </div>
            <Badge tone={score >= 80 ? "success" : "primary"}>{score}/100</Badge>
          </div>

          <div className="rounded-[var(--radius)] border border-border p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Recommandations de formation</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {recommendations.map((item) => (
                <li key={item.title}>
                  <span className="font-medium text-foreground">{item.title}</span> — {item.reason}
                </li>
              ))}
            </ul>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <h2 className="mb-3 font-semibold">Offres à fort potentiel</h2>
          <div className="space-y-3">
            {jobs.map((job) => (
              <div key={job.id} className="rounded-[var(--radius)] border border-border p-4">
                <div className="font-semibold">{job.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{job.location ?? "Lieu non précisé"}</div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
