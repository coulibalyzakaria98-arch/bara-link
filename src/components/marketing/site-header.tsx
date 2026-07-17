import Link from "next/link";
import { Logo } from "@/components/logo";
import { buttonClasses } from "@/components/ui/button";

const NAV = [
  { href: "/emplois", label: "Offres d'emploi" },
  { href: "/#audiences", label: "Pour qui ?" },
  { href: "/#fonctionnalites", label: "Fonctionnalités" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/connexion" className={buttonClasses("ghost", "sm")}>
            Se connecter
          </Link>
          <Link href="/inscription" className={buttonClasses("primary", "sm")}>
            S'inscrire
          </Link>
        </div>
      </div>
    </header>
  );
}
