import "server-only";
import { cookies } from "next/headers";
import {
  signSession,
  verifySession,
  SESSION_COOKIE,
  type SessionPayload,
} from "@/lib/auth/jwt";

export { SESSION_COOKIE, type SessionPayload } from "@/lib/auth/jwt";

/** Dépose le cookie de session (httpOnly, secure en prod). */
export async function createSessionCookie(payload: SessionPayload) {
  const token = await signSession(payload);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 jours
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/** Renvoie la session courante (payload JWT), sans requête base de données. */
export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}
