import { Card, CardBody, Badge } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function MentorshipPage() {
  const domains = ["Développement Web", "Cybersécurité", "Business", "Marketing", "Finance", "RH"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mentorat</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Choisissez un mentor, planifiez des sessions et suivez vos objectifs.
        </p>
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Domaines d’expertise</h2>
              <p className="text-sm text-muted-foreground">Des mentors qualifiés vous accompagnent selon vos besoins.</p>
            </div>
            <Badge tone="accent">Disponible</Badge>
          </div>

          <div className="flex flex-wrap gap-2">
            {domains.map((domain) => (
              <Badge key={domain} tone="primary">{domain}</Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Link href="/dashboard/ia" className={buttonClasses("primary", "md")}>Choisir un mentor</Link>
            <Link href="/dashboard/notifications" className={buttonClasses("outline", "md")}>Voir les notifications</Link>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
