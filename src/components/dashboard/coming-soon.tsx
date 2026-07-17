import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Card, CardBody } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";

export function ComingSoon({
  title = "Votre espace arrive bientôt",
  description = "Ce module fait partie des prochaines versions de Bara Link. En attendant, complétez votre profil.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Card>
      <CardBody className="flex flex-col items-center py-14 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent">
          <Sparkles className="h-6 w-6" />
        </span>
        <h2 className="mt-4 text-lg font-semibold">{title}</h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{description}</p>
        <Link href="/dashboard/profil" className={`mt-6 ${buttonClasses("primary", "md")}`}>
          Compléter mon profil <ArrowRight className="h-4 w-4" />
        </Link>
      </CardBody>
    </Card>
  );
}
