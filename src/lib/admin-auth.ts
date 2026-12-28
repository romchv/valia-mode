import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Admin login: one shared password (ADMIN_PASSWORD). Logging in stores a signed
 * cookie "<expiry>.<signature>". The signature uses the password as its key, so
 * changing the password logs everyone out.
 */
const COOKIE = "admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

const password = () => process.env.ADMIN_PASSWORD || null;

export const adminConfigured = () => !!password();

const sign = (expiry: number, key: string) =>
  createHmac("sha256", key).update(`admin:${expiry}`).digest("base64url");

const sameText = (a: string, b: string) => {
  // Hash first so lengths match and the comparison takes the same time
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
};

export function checkPassword(input: string): boolean {
  const key = password();
  return !!key && sameText(input, key);
}

export async function isAdmin(): Promise<boolean> {
  const key = password();
  if (!key) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [expiryText, signature] = value.split(".");
  const expiry = Number(expiryText);
  if (!Number.isFinite(expiry) || expiry < Date.now() || !signature) return false;
  return sameText(signature, sign(expiry, key));
}

/** Server Functions and Route Handlers only (they can set cookies). */
export async function startAdminSession() {
  const key = password();
  if (!key) return;
  const expiry = Date.now() + MAX_AGE_SECONDS * 1000;
  (await cookies()).set(COOKIE, `${expiry}.${sign(expiry, key)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function endAdminSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}
