import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth/password";
import { createSessionCookie } from "@/lib/auth/session";
import { registerSchema } from "@/lib/validators/auth";

function isDatabaseUnavailableError(error: unknown) {
  return (
    error instanceof Error &&
    /can't reach database server|database server|connection|ECONNREFUSED|P1001/i.test(error.message)
  );
}

export async function POST(req: Request) {
  try {
    const json = await req.json().catch(() => null);
    const parsed = registerSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données invalides.", issues: parsed.error.flatten().fieldErrors },
        { status: 422 },
      );
    }

    const { role, email, password, firstName, lastName, organizationName } =
      parsed.data;

    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Un compte existe déjà avec cette adresse e-mail." },
        { status: 409 },
      );
    }

    const passwordHash = await hashPassword(password);

    // Prépare le profil imbriqué selon le rôle choisi.
    const profile: Prisma.UserCreateInput = { email, passwordHash, role };
    switch (role) {
      case "JEUNE":
        profile.youth = { create: { firstName: firstName!, lastName: lastName! } };
        break;
      case "ENTREPRENEUR":
        profile.entrepreneur = {
          create: { firstName: firstName!, lastName: lastName! },
        };
        break;
      case "MENTOR":
        profile.mentor = { create: { firstName: firstName!, lastName: lastName! } };
        break;
      case "ENTREPRISE":
        profile.company = { create: { name: organizationName! } };
        break;
      case "INVESTISSEUR":
        profile.investor = { create: { name: organizationName! } };
        break;
    }

    const user = await db.user.create({ data: profile });

    await db.notification.create({
      data: {
        userId: user.id,
        type: "SYSTEME",
        title: "Bienvenue sur Bara Link 🎉",
        body: "Complétez votre profil pour recevoir des recommandations personnalisées.",
        link: "/dashboard/profil",
      },
    });

    await createSessionCookie({ sub: user.id, email: user.email, role: user.role });

    return NextResponse.json({ ok: true, role: user.role }, { status: 201 });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      return NextResponse.json(
        { error: "Le service de base de données est indisponible pour le moment." },
        { status: 503 },
      );
    }

    console.error("Register route error", error);
    return NextResponse.json(
      { error: "Une erreur interne s'est produite." },
      { status: 500 },
    );
  }
}
