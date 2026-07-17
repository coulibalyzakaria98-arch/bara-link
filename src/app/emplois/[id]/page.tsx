import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Building2, Clock, Wallet, Briefcase } from "lucide-react";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth/session";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
import { ApplyForm } from "@/components/jobs/apply-form";
import { CONTRACT_LABELS } from "@/lib/labels";
import { formatSalaryRange, timeAgo } from "@/lib/utils";

type Params = Promise<{ id: string }>;

export default async function JobDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const job = await db.job.findUnique({
    where: { id },
    include: { company: true },
  });
  if (!job) notFound();

  const session = await getSession();
  const alreadyApplied =
    session?.role === "JEUNE"
      ? Boolean(
          await db.application.findUnique({
            where: { jobId_applicantId: { jobId: id, applicantId: session.sub } },
          }),
        )
      : false;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-10">
        <Link href="/emplois" className="text-sm text-muted-foreground hover:text-foreground">
          ← Toutes les offres
        </Link>

        <Card className="mt-4">
          <CardBody className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">{job.title}</h1>
                <p className="mt-1 flex items-center gap-1.5 text-muted-foreground">
                  <Building2 className="h-4 w-4" /> {job.company.name}
                </p>
              </div>
              <Badge tone={job.status === "PUBLIEE" ? "success" : "danger"}>
                {job.status === "PUBLIEE" ? "Ouverte" : "Fermée"}
              </Badge>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Meta icon={Briefcase} label="Type de contrat" value={CONTRACT_LABELS[job.contractType]} />
              <Meta
                icon={MapPin}
                label="Lieu"
                value={`${job.location ?? "Non précisé"}${job.remote ? " · Télétravail" : ""}`}
              />
              <Meta icon={Wallet} label="Rémunération" value={formatSalaryRange(job.salaryMin, job.salaryMax)} />
              <Meta icon={Clock} label="Publiée" value={timeAgo(job.publishedAt)} />
            </div>

            {job.skills.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <Badge key={s} tone="primary">
                    {s}
                  </Badge>
                ))}
              </div>
            )}

            <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-foreground/90">
              {job.description}
            </div>
          </CardBody>
        </Card>

        {/* Zone candidature */}
        <Card className="mt-6">
          <CardBody className="p-6">
            <h2 className="text-lg font-semibold">Postuler</h2>

            {job.status !== "PUBLIEE" ? (
              <p className="mt-2 text-sm text-muted-foreground">
                Cette offre n'accepte plus de candidatures.
              </p>
            ) : !session ? (
              <div className="mt-3">
                <p className="text-sm text-muted-foreground">
                  Connectez-vous en tant que jeune pour postuler.
                </p>
                <Link
                  href={`/connexion?suivant=/emplois/${job.id}`}
                  className={`mt-3 ${buttonClasses("primary", "md")}`}
                >
                  Se connecter pour postuler
                </Link>
              </div>
            ) : session.role !== "JEUNE" ? (
              <p className="mt-2 text-sm text-muted-foreground">
                Seuls les comptes « Jeune » peuvent postuler aux offres.
              </p>
            ) : alreadyApplied ? (
              <div className="mt-3 rounded-[var(--radius)] bg-green-50 px-4 py-3 text-sm text-green-700">
                ✓ Vous avez déjà postulé à cette offre.{" "}
                <Link href="/dashboard/candidatures" className="font-semibold underline">
                  Voir mes candidatures
                </Link>
              </div>
            ) : (
              <div className="mt-4">
                <ApplyForm jobId={job.id} />
              </div>
            )}
          </CardBody>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}

function Meta({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-[var(--radius)] bg-muted/50 px-3 py-2.5">
      <Icon className="h-4 w-4 text-primary" />
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-medium">{value}</div>
      </div>
    </div>
  );
}
