import Link from "next/link";
import { GraduationCap, Sparkles } from "lucide-react";
import { db } from "@/lib/db";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";

export const metadata = { title: "Formations" };

export default async function FormationsPage() {
  let formations = [] as Awaited<ReturnType<typeof db.formation.findMany>>;
  try {
    formations = await db.formation.findMany({
      orderBy: { createdAt: "desc" },
      take: 12,
    });
  } catch {
    formations = [];
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Formations recommandées</h1>
            <p className="mt-2 text-muted-foreground">
              Développez vos compétences grâce à un catalogue de formations à forte valeur ajoutée.
            </p>
          </div>
          <Link href="/connexion" className={buttonClasses("primary", "md")}>Créer un compte</Link>
        </div>

        {formations.length === 0 ? (
          <Card className="mt-8">
            <CardBody className="flex flex-col items-center py-12 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                <Sparkles className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-semibold">Le catalogue arrive bientôt</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Les formations seront ajoutées progressivement pour soutenir l’insertion professionnelle.
              </p>
            </CardBody>
          </Card>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {formations.map((formation) => (
              <Card key={formation.id}>
                <CardBody>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{formation.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{formation.provider ?? "Partenaire Bara Link"}</p>
                    </div>
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10 text-primary">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                  </div>
                  {formation.sector && <Badge tone="primary" className="mt-4">{formation.sector}</Badge>}
                  {formation.description && <p className="mt-3 text-sm text-muted-foreground">{formation.description}</p>}
                  {formation.url && (
                    <a href={formation.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-medium text-primary hover:underline">
                      En savoir plus
                    </a>
                  )}
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
