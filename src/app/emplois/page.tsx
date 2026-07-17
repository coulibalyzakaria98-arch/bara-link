import type { Metadata } from "next";
import { Search } from "lucide-react";
import type { Prisma, ContractType } from "@prisma/client";
import { db } from "@/lib/db";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { JobCard } from "@/components/jobs/job-card";
import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CONTRACT_LABELS, SECTORS } from "@/lib/labels";
import { CONTRACT_TYPES } from "@/lib/validators/job";

export const metadata: Metadata = { title: "Offres d'emploi" };

type SP = Promise<{ [key: string]: string | string[] | undefined }>;

function str(v: string | string[] | undefined): string {
  return typeof v === "string" ? v : "";
}

export default async function EmploisPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = str(sp.q);
  const sector = str(sp.sector);
  const contractType = str(sp.contract);
  const location = str(sp.location);

  const where: Prisma.JobWhereInput = { status: "PUBLIEE" };
  if (q)
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
    ];
  if (sector) where.sector = sector;
  if (location) where.location = { contains: location, mode: "insensitive" };
  if (CONTRACT_TYPES.includes(contractType as ContractType))
    where.contractType = contractType as ContractType;

  const jobs = await db.job.findMany({
    where,
    include: { company: { select: { name: true } } },
    orderBy: { publishedAt: "desc" },
    take: 60,
  });

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold tracking-tight">Offres d'emploi</h1>
        <p className="mt-2 text-muted-foreground">
          {jobs.length} offre{jobs.length > 1 ? "s" : ""} disponible
          {jobs.length > 1 ? "s" : ""}.
        </p>

        {/* Filtres */}
        <form className="mt-6 grid gap-3 rounded-[var(--radius)] border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5">
          <Input
            name="q"
            defaultValue={q}
            placeholder="Poste, mot-clé…"
            className="lg:col-span-2"
          />
          <Input name="location" defaultValue={location} placeholder="Ville" />
          <Select name="sector" defaultValue={sector}>
            <option value="">Tous les secteurs</option>
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
          <Select name="contract" defaultValue={contractType}>
            <option value="">Tout type de contrat</option>
            {CONTRACT_TYPES.map((c) => (
              <option key={c} value={c}>
                {CONTRACT_LABELS[c]}
              </option>
            ))}
          </Select>
          <Button type="submit" className="sm:col-span-2 lg:col-span-5">
            <Search className="h-4 w-4" /> Rechercher
          </Button>
        </form>

        {/* Résultats */}
        {jobs.length === 0 ? (
          <div className="mt-10 rounded-[var(--radius)] border border-dashed border-border p-12 text-center text-muted-foreground">
            Aucune offre ne correspond à votre recherche.
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
