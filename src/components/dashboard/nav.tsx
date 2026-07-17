"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  Bell,
  Briefcase,
  FileText,
  Bookmark,
  Building2,
  PlusCircle,
  Rocket,
  TrendingUp,
  Users,
} from "lucide-react";
import type { Role } from "@prisma/client";
import { cn } from "@/lib/utils";

type Item = { href: string; label: string; icon: React.ComponentType<{ className?: string }> };

const COMMON_TOP: Item[] = [{ href: "/dashboard", label: "Accueil", icon: Home }];

const BY_ROLE: Record<Role, Item[]> = {
  JEUNE: [
    { href: "/emplois", label: "Offres d'emploi", icon: Briefcase },
    { href: "/dashboard/candidatures", label: "Mes candidatures", icon: FileText },
    { href: "/dashboard/favoris", label: "Favoris", icon: Bookmark },
  ],
  ENTREPRISE: [
    { href: "/dashboard/offres", label: "Mes offres", icon: Building2 },
    { href: "/dashboard/offres/nouvelle", label: "Publier une offre", icon: PlusCircle },
  ],
  ENTREPRENEUR: [{ href: "/dashboard/projet", label: "Mon projet", icon: Rocket }],
  INVESTISSEUR: [{ href: "/dashboard/startups", label: "Startups", icon: TrendingUp }],
  MENTOR: [{ href: "/dashboard/mentorat", label: "Mentorat", icon: Users }],
  ADMIN: [{ href: "/dashboard/admin", label: "Administration", icon: Users }],
};

const COMMON_BOTTOM: Item[] = [
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/profil", label: "Mon profil", icon: User },
];

export function DashboardNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const items = [...COMMON_TOP, ...BY_ROLE[role], ...COMMON_BOTTOM];

  return (
    <nav className="space-y-1">
      {items.map((item) => {
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-[var(--radius)] px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
