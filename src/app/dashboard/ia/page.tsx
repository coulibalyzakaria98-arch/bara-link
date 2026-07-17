import { requireUser } from "@/lib/auth/current-user";
import { db } from "@/lib/db";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { calculateEmployabilityScore, buildJobMatchResult } from "@/features/ai";
import { buttonClasses } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AIDashboardPage() {
  const user = await requireUser();

  const youth = user.youth;
  const experienceItems = Array.isArray(youth?.experiences)
    ? youth.experiences.filter((item): item is { title?: string | null; company?: string | null } => typeof item === "object" && item !== null)
    : [];

  const score = youth
    ? calculateEmployabilityScore({
        skills: youth.skills ?? [],
        languages: youth.languages ?? [],
        certifications: youth.certifications ?? [],
        experiences: experienceItems,
        cvUrl: youth.cvUrl,
        educationLevel: youth.educationLevel,
      })
    : 0;

  const jobs = await db.job.findMany({
    where: { status: "PUBLIEE" },
    include: { company: { select: { name: true } } },
    orderBy: { publishedAt: "desc" },
    take: 4,
  });

  const recommendations = jobs.map((job) => {
    const match = buildJobMatchResult(
      {
        skills: youth?.skills ?? [],
        languages: youth?.languages ?? [],
        educationLevel: youth?.educationLevel,
        location: youth?.location,
      },
      {
        title: job.title,
        skills: job.skills,
        location: job.location,
        sector: job.sector,
      },
    );
    return { ...job, match };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">IA & employabilité</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Obtenez un score d’employabilité et des recommandations personnalisées.
        </p>
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Score d’employabilité</h2>
              <p className="text-sm text-muted-foreground">Votre profil est évalué à partir de vos compétences, certifications, expérience et CV.</p>
            </div>
            <Badge tone="primary">{score}/100</Badge>
          </div>

          <div className="rounded-[var(--radius)] bg-primary/5 p-4">
            <div className="text-4xl font-bold text-primary">{score}</div>
            <p className="mt-1 text-sm text-muted-foreground">Plus votre profil est complet, plus votre score augmente.</p>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Offres recommandées par l’IA</h2>
            <Link href="/emplois" className="text-sm font-medium text-primary hover:underline">
              Voir tout
            </Link>
          </div>

          <div className="space-y-3">
            {recommendations.map((item) => (
              <div key={item.id} className="rounded-[var(--radius)] border border-border p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-sm text-muted-foreground">{item.company.name}</div>
                  </div>
                  <Badge tone={item.match.score >= 80 ? "success" : "primary"}>{item.match.score}%</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.match.reasons.join(" ")}
                </p>
                {item.match.missingSkills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.match.missingSkills.slice(0, 3).map((skill) => (
                      <Badge key={skill} tone="neutral">{skill}</Badge>
                    ))}
                  </div>
                )}
                <Link href={`/emplois/${item.id}`} className={`mt-4 inline-flex ${buttonClasses("outline", "sm")}`}>
                  Voir l’offre
                </Link>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
