import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Connecter les talents, créer des opportunités pour la jeunesse
            ivoirienne.
          </p>
        </div>
        <FooterCol
          title="Plateforme"
          links={[
            { href: "/emplois", label: "Offres d'emploi" },
            { href: "/inscription", label: "Créer un compte" },
            { href: "/connexion", label: "Se connecter" },
          ]}
        />
        <FooterCol
          title="Publics"
          links={[
            { href: "/inscription?role=JEUNE", label: "Jeunes" },
            { href: "/inscription?role=ENTREPRISE", label: "Entreprises" },
            { href: "/inscription?role=MENTOR", label: "Mentors" },
          ]}
        />
        <FooterCol
          title="Ressources"
          links={[
            { href: "/#fonctionnalites", label: "Fonctionnalités" },
            { href: "/#audiences", label: "À propos" },
          ]}
        />
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Bara Link — Tous droits réservés.
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
