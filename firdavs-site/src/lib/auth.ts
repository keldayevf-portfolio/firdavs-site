import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";
import { SESSION_COOKIE, verifySessionToken } from "./session";

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

/** Constant-time password check against the server-only ADMIN_PASSWORD variable. */
export function checkPassword(input: string): boolean {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) return false;
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(configured, "utf8").digest();
  return timingSafeEqual(a, b);
}
