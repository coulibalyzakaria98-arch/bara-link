import { redirect } from "next/navigation";
import { publishJob } from "@/lib/actions/jobs";
import { requireRole } from "@/lib/auth/current-user";
import { Card, CardBody } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/input";
import { CONTRACT_TYPES } from "@/lib/validators/job";
import { CONTRACT_LABELS, SECTORS } from "@/lib/labels";

export const dynamic = "force-dynamic";

export default async function NewJobPage() {
  await requireRole(["ENTREPRISE"]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Publier une offre</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Décrivez votre besoin et atteignez les candidats adaptés à votre entreprise.
        </p>
      </div>

      <Card>
        <CardBody>
          <form action={publishJob} className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <Label htmlFor="title">Titre du poste</Label>
              <Input id="title" name="title" placeholder="Ex. Développeur Front-end" />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" placeholder="Décrivez le poste, les missions et les attentes." />
            </div>
            <div>
              <Label htmlFor="sector">Secteur</Label>
              <Select id="sector" name="sector">
                <option value="">Sélectionner</option>
                {SECTORS.map((sector) => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="location">Localisation</Label>
              <Input id="location" name="location" placeholder="Abidjan, Yamoussoukro..." />
            </div>
            <div>
              <Label htmlFor="contractType">Type de contrat</Label>
              <Select id="contractType" name="contractType" defaultValue="CDI">
                {CONTRACT_TYPES.map((type) => (
                  <option key={type} value={type}>{CONTRACT_LABELS[type]}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="remote">Télétravail</Label>
              <Select id="remote" name="remote" defaultValue="false">
                <option value="false">Non</option>
                <option value="true">Oui</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="salaryMin">Salaire minimum (FCFA)</Label>
              <Input id="salaryMin" name="salaryMin" type="number" />
            </div>
            <div>
              <Label htmlFor="salaryMax">Salaire maximum (FCFA)</Label>
              <Input id="salaryMax" name="salaryMax" type="number" />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="skills">Compétences clés (séparées par des virgules)</Label>
              <Input id="skills" name="skills" placeholder="React, Node.js, SQL" />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <Button type="submit">Publier l’offre</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
