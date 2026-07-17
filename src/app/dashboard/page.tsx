import Link from "next/link";
import {
  FileText,
  Bookmark,
  Briefcase,
  Building2,
  Users,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { requireUser } from "@/lib/auth/current-user";
import { displayName } from "@/lib/auth/display";
import { db } from "@/lib/db";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
import { JobCard } from "@/components/jobs/job-card";
import { APPLICATION_LABELS, APPLICATION_TONE } from "@/lib/labels";
import { timeAgo } from "@/lib/utils";

export default async function DashboardHome() {
  const user = await requireUser();
  const name = displayName(user).split(" ")[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Bonjour {name} 👋</h1>
        <p className="mt-1 text-muted-foreground">Voici un aperçu de votre activité.</p>
      </div>

      {user.role === "JEUNE" && <YouthHome userId={user.id} />}
      {user.role === "ENTREPRISE" && <CompanyHome userId={user.id} />}
      {["ENTREPRENEUR", "INVESTISSEUR", "MENTOR", "ADMIN"].includes(user.role) && (
        <ComingSoon />
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: number | string;
  label: string;
  href: string;
}) {
  return (
    <Link href={href}>
      <Card className="transition-shadow hover:shadow-md">
        <CardBody className="flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
}

async function YouthHome({ userId }: { userId: string }) {
  const [applications, saved, recentJobs, lastApps] = await Promise.all([
    db.application.count({ where: { applicantId: userId } }),
    db.savedJob.count({ where: { userId } }),
    db.job.findMany({
      where: { status: "PUBLIEE" },
      include: { company: { select: { name: true } } },
      orderBy: { publishedAt: "desc" },
      take: 3,
    }),
    db.application.findMany({
      where: { applicantId: userId },
      include: { job: { select: { title: true } } },
      orderBy: { updatedAt: "desc" },
      take: 4,
    }),
  ]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={FileText} value={applications} label="Candidatures" href="/dashboard/candidatures" />
        <StatCard icon={Bookmark} value={saved} label="Offres sauvegardées" href="/dashboard/favoris" />
        <StatCard icon={Briefcase} value="Voir" label="Explorer les offres" href="/emplois" />
      </div>

      {lastApps.length > 0 && (
        <Card>
          <CardBody>
            <h2 className="mb-3 font-semibold">Mes dernières candidatures</h2>
            <ul className="divide-y divide-border">
              {lastApps.map((a) => (
                <li key={a.id} className="flex items-center justify-between py-2.5">
                  <span className="text-sm">{a.job.title}</span>
                  <Badge tone={APPLICATION_TONE[a.status]}>
                    {APPLICATION_LABELS[a.status]}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      )}

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Offres recommandées</h2>
          <Link href="/emplois" className="text-sm font-medium text-primary hover:underline">
            Tout voir
          </Link>
        </div>
        {recentJobs.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aucune offre pour le moment.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

async function CompanyHome({ userId }: { userId: string }) {
  const company = await db.companyProfile.findUnique({ where: { userId } });
  if (!company) return <ComingSoon />;

  const [openJobs, totalApps, recentApps] = await Promise.all([
    db.job.count({ where: { companyId: company.id, status: "PUBLIEE" } }),
    db.application.count({ where: { job: { companyId: company.id } } }),
    db.application.findMany({
      where: { job: { companyId: company.id } },
      include: { job: { select: { id: true, title: true } } },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={Building2} value={openJobs} label="Offres ouvertes" href="/dashboard/offres" />
        <StatCard icon={Users} value={totalApps} label="Candidatures reçues" href="/dashboard/offres" />
        <StatCard icon={Briefcase} value="+ Publier" label="Nouvelle offre" href="/dashboard/offres/nouvelle" />
      </div>

      <Card>
        <CardBody>
          <h2 className="mb-3 font-semibold">Candidatures récentes</h2>
          {recentApps.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Pas encore de candidature.{" "}
              <Link href="/dashboard/offres/nouvelle" className="text-primary hover:underline">
                Publiez une offre
              </Link>{" "}
              pour commencer.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {recentApps.map((a) => (
                <li key={a.id} className="flex items-center justify-between py-2.5">
                  <div>
                    <div className="text-sm font-medium">{a.job.title}</div>
                    <div className="text-xs text-muted-foreground">{timeAgo(a.createdAt)}</div>
                  </div>
                  <Link
                    href={`/dashboard/offres/${a.job.id}/candidatures`}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Voir
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardBody>
      </Card>
    </>
  );
}

function ComingSoon() {
  return (
    <Card>
      <CardBody className="flex flex-col items-center py-14 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent">
          <Sparkles className="h-6 w-6" />
        </span>
        <h2 className="mt-4 text-lg font-semibold">Votre espace arrive bientôt</h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Les modules dédiés (projets, investissements, mentorat) font partie des
          prochaines versions de Bara Link. En attendant, complétez votre profil.
        </p>
        <Link href="/dashboard/profil" className={`mt-6 ${buttonClasses("primary", "md")}`}>
          Compléter mon profil <ArrowRight className="h-4 w-4" />
        </Link>
      </CardBody>
    </Card>
  );
}
