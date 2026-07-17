import { requireUser } from "@/lib/auth/current-user";
import { displayName, initials } from "@/lib/auth/display";
import { db } from "@/lib/db";
import { Logo } from "@/components/logo";
import { DashboardNav } from "@/components/dashboard/nav";
import { LogoutButton } from "@/components/dashboard/logout-button";
import { ROLE_LABELS } from "@/lib/auth/roles";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  const name = displayName(user);
  const unread = await db.notification.count({
    where: { userId: user.id, read: false },
  });

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 lg:shrink-0">
        <div className="lg:sticky lg:top-6 space-y-6">
          <Logo />

          <div className="flex items-center gap-3 rounded-[var(--radius)] border border-border bg-card p-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 font-bold text-primary">
              {initials(name) || "?"}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{name}</div>
              <div className="text-xs text-muted-foreground">
                {ROLE_LABELS[user.role]}
                {unread > 0 && ` · ${unread} notif.`}
              </div>
            </div>
          </div>

          <DashboardNav role={user.role} />

          <div className="border-t border-border pt-3">
            <LogoutButton />
          </div>
        </div>
      </aside>

      {/* Contenu */}
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
