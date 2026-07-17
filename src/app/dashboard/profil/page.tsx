import { redirect } from "next/navigation";
import { saveProfile } from "@/lib/actions/profile";
import { requireUser } from "@/lib/auth/current-user";
import { Card, CardBody, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/input";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { SECTORS } from "@/lib/labels";

export const dynamic = "force-dynamic";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ success?: string }> }) {
  const user = await requireUser();
  const params = await searchParams;
  const success = params.success === "1";

  if (success) {
    redirect("/dashboard/profil");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mon profil</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Complétez votre fiche pour améliorer votre visibilité sur Bara Link.
        </p>
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Informations de base</h2>
              <p className="text-sm text-muted-foreground">Rôle actuel : {ROLE_LABELS[user.role]}</p>
            </div>
            <Badge tone="primary">{user.role}</Badge>
          </div>

          <form action={saveProfile} className="grid gap-4 md:grid-cols-2">
            {user.role === "JEUNE" && (
              <>
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input id="firstName" name="firstName" defaultValue={user.youth?.firstName ?? ""} />
                </div>
                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input id="lastName" name="lastName" defaultValue={user.youth?.lastName ?? ""} />
                </div>
                <div>
                  <Label htmlFor="location">Localisation</Label>
                  <Input id="location" name="location" defaultValue={user.youth?.location ?? ""} />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" name="phone" defaultValue={user.youth?.phone ?? ""} />
                </div>
                <div>
                  <Label htmlFor="educationLevel">Niveau d’étude</Label>
                  <Select id="educationLevel" name="educationLevel" defaultValue={user.youth?.educationLevel ?? ""}>
                    <option value="">Sélectionner</option>
                    <option value="AUCUN">Aucun</option>
                    <option value="CEPE">CEPE</option>
                    <option value="BEPC">BEPC</option>
                    <option value="BAC">BAC</option>
                    <option value="BTS">BTS</option>
                    <option value="LICENCE">Licence</option>
                    <option value="MASTER">Master</option>
                    <option value="DOCTORAT">Doctorat</option>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="availability">Disponibilité</Label>
                  <Input id="availability" name="availability" defaultValue={user.youth?.availability ?? ""} />
                </div>
                <div>
                  <Label htmlFor="expectedSalary">Salaire souhaité (FCFA)</Label>
                  <Input id="expectedSalary" name="expectedSalary" type="number" defaultValue={user.youth?.expectedSalary ?? ""} />
                </div>
                <div>
                  <Label htmlFor="cvUrl">Lien CV</Label>
                  <Input id="cvUrl" name="cvUrl" defaultValue={user.youth?.cvUrl ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="headline">Titre professionnel</Label>
                  <Input id="headline" name="headline" defaultValue={user.youth?.headline ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="bio">Présentation</Label>
                  <Textarea id="bio" name="bio" defaultValue={user.youth?.bio ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="skills">Compétences (séparées par des virgules)</Label>
                  <Input id="skills" name="skills" defaultValue={(user.youth?.skills ?? []).join(", ")} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="languages">Langues (séparées par des virgules)</Label>
                  <Input id="languages" name="languages" defaultValue={(user.youth?.languages ?? []).join(", ")} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="certifications">Certifications (séparées par des virgules)</Label>
                  <Input id="certifications" name="certifications" defaultValue={(user.youth?.certifications ?? []).join(", ")} />
                </div>
              </>
            )}

            {user.role === "ENTREPRISE" && (
              <>
                <div>
                  <Label htmlFor="name">Nom de l’entreprise</Label>
                  <Input id="name" name="name" defaultValue={user.company?.name ?? ""} />
                </div>
                <div>
                  <Label htmlFor="sector">Secteur</Label>
                  <Select id="sector" name="sector" defaultValue={user.company?.sector ?? ""}>
                    <option value="">Sélectionner</option>
                    {SECTORS.map((sector) => (
                      <option key={sector} value={sector}>{sector}</option>
                    ))}
                  </Select>
                </div>
                <div>
                  <Label htmlFor="location">Localisation</Label>
                  <Input id="location" name="location" defaultValue={user.company?.location ?? ""} />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" name="phone" defaultValue={user.company?.phone ?? ""} />
                </div>
                <div>
                  <Label htmlFor="website">Site web</Label>
                  <Input id="website" name="website" defaultValue={user.company?.website ?? ""} />
                </div>
                <div>
                  <Label htmlFor="size">Taille</Label>
                  <Input id="size" name="size" defaultValue={user.company?.size ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" defaultValue={user.company?.description ?? ""} />
                </div>
              </>
            )}

            {user.role === "ENTREPRENEUR" && (
              <>
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input id="firstName" name="firstName" defaultValue={user.entrepreneur?.firstName ?? ""} />
                </div>
                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input id="lastName" name="lastName" defaultValue={user.entrepreneur?.lastName ?? ""} />
                </div>
                <div>
                  <Label htmlFor="projectName">Nom du projet</Label>
                  <Input id="projectName" name="projectName" defaultValue={user.entrepreneur?.projectName ?? ""} />
                </div>
                <div>
                  <Label htmlFor="sector">Secteur</Label>
                  <Input id="sector" name="sector" defaultValue={user.entrepreneur?.sector ?? ""} />
                </div>
                <div>
                  <Label htmlFor="fundingNeed">Besoin financier (FCFA)</Label>
                  <Input id="fundingNeed" name="fundingNeed" type="number" defaultValue={user.entrepreneur?.fundingNeed ?? ""} />
                </div>
                <div>
                  <Label htmlFor="pitchDeckUrl">Lien du pitch deck</Label>
                  <Input id="pitchDeckUrl" name="pitchDeckUrl" defaultValue={user.entrepreneur?.pitchDeckUrl ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="problem">Problème</Label>
                  <Textarea id="problem" name="problem" defaultValue={user.entrepreneur?.problem ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="solution">Solution</Label>
                  <Textarea id="solution" name="solution" defaultValue={user.entrepreneur?.solution ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="targetMarket">Marché cible</Label>
                  <Textarea id="targetMarket" name="targetMarket" defaultValue={user.entrepreneur?.targetMarket ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="businessModel">Business model</Label>
                  <Textarea id="businessModel" name="businessModel" defaultValue={user.entrepreneur?.businessModel ?? ""} />
                </div>
              </>
            )}

            {user.role === "INVESTISSEUR" && (
              <>
                <div>
                  <Label htmlFor="name">Nom</Label>
                  <Input id="name" name="name" defaultValue={user.investor?.name ?? ""} />
                </div>
                <div>
                  <Label htmlFor="organization">Organisation</Label>
                  <Input id="organization" name="organization" defaultValue={user.investor?.organization ?? ""} />
                </div>
                <div>
                  <Label htmlFor="ticketMin">Ticket min (FCFA)</Label>
                  <Input id="ticketMin" name="ticketMin" type="number" defaultValue={user.investor?.ticketMin ?? ""} />
                </div>
                <div>
                  <Label htmlFor="ticketMax">Ticket max (FCFA)</Label>
                  <Input id="ticketMax" name="ticketMax" type="number" defaultValue={user.investor?.ticketMax ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="sectors">Secteurs d’intérêt (séparés par des virgules)</Label>
                  <Input id="sectors" name="sectors" defaultValue={(user.investor?.sectors ?? []).join(", ")} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="bio">Présentation</Label>
                  <Textarea id="bio" name="bio" defaultValue={user.investor?.bio ?? ""} />
                </div>
              </>
            )}

            {user.role === "MENTOR" && (
              <>
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input id="firstName" name="firstName" defaultValue={user.mentor?.firstName ?? ""} />
                </div>
                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input id="lastName" name="lastName" defaultValue={user.mentor?.lastName ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="expertise">Domaines d’expertise (séparés par des virgules)</Label>
                  <Input id="expertise" name="expertise" defaultValue={(user.mentor?.expertise ?? []).join(", ")} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="availability">Disponibilités</Label>
                  <Input id="availability" name="availability" defaultValue={user.mentor?.availability ?? ""} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="bio">Présentation</Label>
                  <Textarea id="bio" name="bio" defaultValue={user.mentor?.bio ?? ""} />
                </div>
              </>
            )}

            <div className="md:col-span-2 flex justify-end">
              <Button type="submit">Enregistrer mon profil</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
