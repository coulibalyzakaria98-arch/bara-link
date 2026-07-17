import Link from "next/link";
import { Bell, CheckCheck, Inbox } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/current-user";
import { markAllNotificationsRead, markNotificationRead } from "@/lib/actions/notifications";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NOTIFICATION_LABELS } from "@/lib/labels";
import { timeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function NotificationsPage() {
  const user = await requireUser();
  const notifications = await db.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Restez informé des nouvelles opportunités et réponses.
          </p>
        </div>
        {notifications.some((n) => !n.read) && (
          <form action={markAllNotificationsRead}>
            <Button type="submit" variant="outline">
              <CheckCheck className="h-4 w-4" /> Tout marquer comme lu
            </Button>
          </form>
        )}
      </div>

      {notifications.length === 0 ? (
        <Card>
          <CardBody className="flex flex-col items-center py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
              <Inbox className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-semibold">Aucune notification</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Vous recevrez ici les nouvelles offres, candidatures et réponses.
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <Card key={notification.id} className={!notification.read ? "border-primary/30" : ""}>
              <CardBody className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-3">
                  <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-primary">
                    <Bell className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{notification.title}</h3>
                      <Badge tone={notification.read ? "neutral" : "primary"}>
                        {NOTIFICATION_LABELS[notification.type]}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{notification.body}</p>
                    <p className="mt-2 text-xs text-muted-foreground">{timeAgo(notification.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {notification.link && (
                    <Link href={notification.link} className="text-sm font-medium text-primary hover:underline">
                      Ouvrir
                    </Link>
                  )}
                  {!notification.read && (
                    <form action={markNotificationRead.bind(null, notification.id)}>
                      <Button type="submit" variant="outline" size="sm">
                        Marquer lu
                      </Button>
                    </form>
                  )}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
