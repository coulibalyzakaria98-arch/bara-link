"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/current-user";

function parseIntOrNull(value: FormDataEntryValue | null): number | null {
  if (value == null || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.trunc(parsed) : null;
}

function parseString(value: FormDataEntryValue | null): string | null {
  if (value == null) return null;
  const text = String(value).trim();
  return text.length > 0 ? text : null;
}

function parseList(value: FormDataEntryValue | null): string[] {
  return (parseString(value) ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function saveProfile(formData: FormData): Promise<void> {
  const user = await requireUser();

  switch (user.role) {
    case "JEUNE": {
      const firstName = parseString(formData.get("firstName")) ?? user.youth?.firstName ?? "Prénom";
      const lastName = parseString(formData.get("lastName")) ?? user.youth?.lastName ?? "Nom";
      await db.youthProfile.upsert({
        where: { userId: user.id },
        update: {
          firstName,
          lastName,
          location: parseString(formData.get("location")),
          phone: parseString(formData.get("phone")),
          educationLevel: parseString(formData.get("educationLevel")) as any,
          headline: parseString(formData.get("headline")),
          bio: parseString(formData.get("bio")),
          skills: parseList(formData.get("skills")),
          languages: parseList(formData.get("languages")),
          certifications: parseList(formData.get("certifications")),
          availability: parseString(formData.get("availability")),
          expectedSalary: parseIntOrNull(formData.get("expectedSalary")),
          cvUrl: parseString(formData.get("cvUrl")),
        },
        create: {
          userId: user.id,
          firstName,
          lastName,
          location: parseString(formData.get("location")),
          phone: parseString(formData.get("phone")),
          educationLevel: parseString(formData.get("educationLevel")) as any,
          headline: parseString(formData.get("headline")),
          bio: parseString(formData.get("bio")),
          skills: parseList(formData.get("skills")),
          languages: parseList(formData.get("languages")),
          certifications: parseList(formData.get("certifications")),
          availability: parseString(formData.get("availability")),
          expectedSalary: parseIntOrNull(formData.get("expectedSalary")),
          cvUrl: parseString(formData.get("cvUrl")),
        },
      });
      break;
    }
    case "ENTREPRISE": {
      await db.companyProfile.upsert({
        where: { userId: user.id },
        update: {
          name: parseString(formData.get("name")) ?? user.company?.name ?? "Entreprise",
          sector: parseString(formData.get("sector")),
          description: parseString(formData.get("description")),
          website: parseString(formData.get("website")),
          location: parseString(formData.get("location")),
          phone: parseString(formData.get("phone")),
          size: parseString(formData.get("size")),
        },
        create: {
          userId: user.id,
          name: parseString(formData.get("name")) ?? "Entreprise",
          sector: parseString(formData.get("sector")),
          description: parseString(formData.get("description")),
          website: parseString(formData.get("website")),
          location: parseString(formData.get("location")),
          phone: parseString(formData.get("phone")),
          size: parseString(formData.get("size")),
        },
      });
      break;
    }
    case "ENTREPRENEUR": {
      await db.entrepreneurProfile.upsert({
        where: { userId: user.id },
        update: {
          firstName: parseString(formData.get("firstName")) ?? user.entrepreneur?.firstName ?? "Prénom",
          lastName: parseString(formData.get("lastName")) ?? user.entrepreneur?.lastName ?? "Nom",
          projectName: parseString(formData.get("projectName")),
          sector: parseString(formData.get("sector")),
          problem: parseString(formData.get("problem")),
          solution: parseString(formData.get("solution")),
          targetMarket: parseString(formData.get("targetMarket")),
          businessModel: parseString(formData.get("businessModel")),
          fundingNeed: parseIntOrNull(formData.get("fundingNeed")),
          pitchDeckUrl: parseString(formData.get("pitchDeckUrl")),
        },
        create: {
          userId: user.id,
          firstName: parseString(formData.get("firstName")) ?? "Prénom",
          lastName: parseString(formData.get("lastName")) ?? "Nom",
          projectName: parseString(formData.get("projectName")),
          sector: parseString(formData.get("sector")),
          problem: parseString(formData.get("problem")),
          solution: parseString(formData.get("solution")),
          targetMarket: parseString(formData.get("targetMarket")),
          businessModel: parseString(formData.get("businessModel")),
          fundingNeed: parseIntOrNull(formData.get("fundingNeed")),
          pitchDeckUrl: parseString(formData.get("pitchDeckUrl")),
        },
      });
      break;
    }
    case "INVESTISSEUR": {
      await db.investorProfile.upsert({
        where: { userId: user.id },
        update: {
          name: parseString(formData.get("name")) ?? user.investor?.name ?? "Investisseur",
          organization: parseString(formData.get("organization")),
          sectors: parseList(formData.get("sectors")),
          ticketMin: parseIntOrNull(formData.get("ticketMin")),
          ticketMax: parseIntOrNull(formData.get("ticketMax")),
          bio: parseString(formData.get("bio")),
        },
        create: {
          userId: user.id,
          name: parseString(formData.get("name")) ?? "Investisseur",
          organization: parseString(formData.get("organization")),
          sectors: parseList(formData.get("sectors")),
          ticketMin: parseIntOrNull(formData.get("ticketMin")),
          ticketMax: parseIntOrNull(formData.get("ticketMax")),
          bio: parseString(formData.get("bio")),
        },
      });
      break;
    }
    case "MENTOR": {
      await db.mentorProfile.upsert({
        where: { userId: user.id },
        update: {
          firstName: parseString(formData.get("firstName")) ?? user.mentor?.firstName ?? "Prénom",
          lastName: parseString(formData.get("lastName")) ?? user.mentor?.lastName ?? "Nom",
          expertise: parseList(formData.get("expertise")),
          bio: parseString(formData.get("bio")),
          availability: parseString(formData.get("availability")),
        },
        create: {
          userId: user.id,
          firstName: parseString(formData.get("firstName")) ?? "Prénom",
          lastName: parseString(formData.get("lastName")) ?? "Nom",
          expertise: parseList(formData.get("expertise")),
          bio: parseString(formData.get("bio")),
          availability: parseString(formData.get("availability")),
        },
      });
      break;
    }
    default:
      break;
  }

  revalidatePath("/dashboard/profil");
  redirect("/dashboard/profil?success=1");
}
