import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/auth/password";
import { createSessionCookie } from "@/lib/auth/session";
import { loginSchema } from "@/lib/validators/auth";

function isDatabaseUnavailableError(error: unknown) {
  return (
    error instanceof Error &&
    /can't reach database server|database server|connection|ECONNREFUSED|P1001/i.test(error.message)
  );
}

export async function POST(req: Request) {
  try {
    const json = await req.json().catch(() => null);
    const parsed = loginSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json({ error: "Données invalides." }, { status: 422 });
    }

    const { email, password } = parsed.data;
    const user = await db.user.findUnique({ where: { email } });

    // Message générique pour ne pas révéler l'existence d'un compte.
    const invalid = NextResponse.json(
      { error: "E-mail ou mot de passe incorrect." },
      { status: 401 },
    );

    if (!user) return invalid;
    const ok = await verifyPassword(user.passwordHash, password);
    if (!ok) return invalid;

    await createSessionCookie({ sub: user.id, email: user.email, role: user.role });
    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      return NextResponse.json(
        { error: "Le service de base de données est indisponible pour le moment." },
        { status: 503 },
      );
    }

    console.error("Login route error", error);
    return NextResponse.json(
      { error: "Une erreur interne s'est produite." },
      { status: 500 },
    );
  }
}
