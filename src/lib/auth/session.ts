import { cookies } from "next/headers";
import {
  decodeSessionToken,
  encodeSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
} from "./token";
import { findUserById, toPublicUser } from "./user-store";
import type { PublicUser } from "./validation";

/**
 * Sets a signed HTTP-only session cookie for the authenticated user.
 */
export async function createSession(user: PublicUser): Promise<void> {
  const token = await encodeSessionToken(user);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

/**
 * Removes the current authentication session cookie.
 */
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Reads and verifies the current session cookie, returning the authenticated user or null.
 */
export async function getSessionUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  const payload = await decodeSessionToken(token);
  if (!payload) {
    return null;
  }

  const user = await findUserById(payload.sub);
  return user ? toPublicUser(user) : null;
}
