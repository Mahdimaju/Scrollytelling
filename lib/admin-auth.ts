import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "atap_nusantara_admin";

// shortcut: env-configurable local admin credentials for zero-setup MVP, replace with Supabase Auth in production.
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@atapnusantara.id";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "nusantara2026";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ?? "atap-nusantara-local-session-secret-v1";

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyCredentials(email: string, password: string): boolean {
  return (
    safeEqual(email.trim().toLowerCase(), ADMIN_EMAIL.toLowerCase()) &&
    safeEqual(password, ADMIN_PASSWORD)
  );
}

export function createSessionToken(email: string): string {
  const exp = Date.now() + 1000 * 60 * 60 * 12;
  const payload = `${email.toLowerCase()}|${exp}`;
  const sig = signPayload(payload);
  return Buffer.from(`${payload}|${sig}`, "utf8").toString("base64url");
}

export function verifySessionToken(token: string | undefined): {
  valid: boolean;
  email?: string;
} {
  if (!token) return { valid: false };
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split("|");
    if (parts.length !== 3) return { valid: false };
    const [email, expStr, sig] = parts;
    const exp = Number(expStr);
    if (!Number.isFinite(exp) || exp < Date.now()) {
      return { valid: false };
    }
    const expectedSig = signPayload(`${email}|${expStr}`);
    if (!safeEqual(sig, expectedSig)) {
      return { valid: false };
    }
    return { valid: true, email };
  } catch {
    return { valid: false };
  }
}

export async function getAdminSession(): Promise<{
  authenticated: boolean;
  email?: string;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const result = verifySessionToken(token);
  return {
    authenticated: result.valid,
    email: result.email,
  };
}
