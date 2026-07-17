import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/auth/password";
import { createSessionCookie } from "@/lib/auth/session";
import { loginSchema } from "@/lib/validators/auth";

export async function POST(req: Request) {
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
}
