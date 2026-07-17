import Link from "next/link";
import {
  Briefcase,
  Building2,
  Rocket,
  TrendingUp,
  GraduationCap,
  Users,
  Sparkles,
  FileText,
  BellRing,
  Search,
  ArrowRight,
} from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Card, CardBody } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";

const AUDIENCES = [
  {
    icon: Briefcase,
    title: "Jeunes",
    desc: "Trouvez un emploi, un stage ou une formation adaptés à votre profil.",
    role: "JEUNE",
  },
  {
    icon: Building2,
    title: "Entreprises",
    desc: "Publiez vos offres et recrutez les meilleurs talents grâce à l'IA.",
    role: "ENTREPRISE",
  },
  {
    icon: Rocket,
    title: "Entrepreneurs",
    desc: "Présentez votre projet et connectez-vous à des investisseurs.",
    role: "ENTREPRENEUR",
  },
  {
    icon: TrendingUp,
    title: "Investisseurs",
    desc: "Découvrez des startups ivoiriennes prometteuses à financer.",
    role: "INVESTISSEUR",
  },
  {
    icon: Users,
    title: "Mentors",
    desc: "Accompagnez la jeunesse et partagez votre expérience.",
    role: "MENTOR",
  },
];

const FEATURES = [
  {
    icon: Sparkles,
    title: "Matching par IA",
    desc: "Un score de compatibilité entre les candidats et les offres, et des recommandations personnalisées.",
  },
  {
    icon: FileText,
    title: "CV & lettre assistés",
    desc: "Analyse, correction et génération de CV et de lettres de motivation adaptés à chaque offre.",
  },
  {
    icon: GraduationCap,
    title: "Formations",
    desc: "Un catalogue de formations recommandées pour combler vos lacunes de compétences.",
  },
  {
    icon: Users,
    title: "Mentorat",
    desc: "Échangez avec des mentors expérimentés pour accélérer votre carrière.",
  },
  {
    icon: BellRing,
    title: "Notifications en temps réel",
    desc: "Nouvelles offres, réponses aux candidatures, entretiens : ne manquez rien.",
  },
  {
    icon: TrendingUp,
    title: "Score d'employabilité",
    desc: "Mesurez votre attractivité sur le marché et suivez votre progression.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" /> Propulsé par l'intelligence
            artificielle
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Connecter les talents,{" "}
            <span className="text-primary">créer des opportunités</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Bara Link facilite l'insertion socio-professionnelle des jeunes
            ivoiriens en les reliant aux entreprises, entrepreneurs,
            investisseurs et mentors.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/inscription" className={buttonClasses("primary", "lg")}>
              Créer mon compte gratuitement <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/emplois" className={buttonClasses("outline", "lg")}>
              <Search className="h-4 w-4" /> Explorer les offres
            </Link>
          </div>

          <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-6 md:grid-cols-4">
            {[
              ["6", "types de profils"],
              ["IA", "matching intelligent"],
              ["100%", "gratuit pour les jeunes"],
              ["🇨🇮", "made in Côte d'Ivoire"],
            ].map(([stat, label]) => (
              <div key={label}>
                <dt className="text-3xl font-extrabold text-primary">{stat}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Audiences */}
      <section id="audiences" className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Une plateforme, plusieurs publics
          </h2>
          <p className="mt-3 text-muted-foreground">
            Quel que soit votre objectif, Bara Link a un espace pour vous.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map(({ icon: Icon, title, desc, role }) => (
            <Link key={role} href={`/inscription?role=${role}`}>
              <Card className="group h-full transition-shadow hover:shadow-md">
                <CardBody>
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Rejoindre <ArrowRight className="h-4 w-4" />
                  </span>
                </CardBody>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="fonctionnalites" className="bg-card py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Des outils intelligents pour réussir
            </h2>
            <p className="mt-3 text-muted-foreground">
              De la recherche d'emploi au financement de projets.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="rounded-3xl bg-primary px-8 py-14 text-center text-primary-foreground">
          <h2 className="text-3xl font-bold">
            Prêt à saisir votre prochaine opportunité ?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
            Rejoignez Bara Link aujourd'hui et laissez l'IA travailler pour votre
            avenir.
          </p>
          <Link
            href="/inscription"
            className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius)] bg-white px-7 py-3 font-semibold text-primary transition-colors hover:bg-white/90"
          >
            Commencer maintenant <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
