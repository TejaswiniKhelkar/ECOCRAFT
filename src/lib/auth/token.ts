import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { isValidRole, type UserRole } from "./roles";
import type { PublicUser } from "./validation";

export const SESSION_COOKIE_NAME = "ecocraft_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const DATA_DIR = path.join(process.cwd(), ".ecocraft-data");
const SECRET_FILE = path.join(DATA_DIR, ".auth-secret");

export interface SessionPayload {
  sub: string;
  name: string;
  email: string;
  role: UserRole;
  exp: number;
}

let cachedSecret: string | null = null;

async function getAuthSecret(): Promise<string> {
  const envSecret = process.env.AUTH_SECRET?.trim();
  if (envSecret && envSecret.length >= 32) {
    return envSecret;
  }

  if (cachedSecret) {
    return cachedSecret;
  }

  try {
    const existing = (await readFile(SECRET_FILE, "utf8")).trim();
    if (existing.length >= 32) {
      cachedSecret = existing;
      return existing;
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }
  }

  await mkdir(DATA_DIR, { recursive: true });
  const generated = randomBytes(32).toString("hex");
  try {
    await writeFile(SECRET_FILE, generated, {
      encoding: "utf8",
      mode: 0o600,
      flag: "wx",
    });
    cachedSecret = generated;
    return generated;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      const existing = (await readFile(SECRET_FILE, "utf8")).trim();
      cachedSecret = existing;
      return existing;
    }
    throw error;
  }
}

function signPayload(encodedPayload: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

/**
 * Encodes and HMAC-signs a session payload containing the user identity and role.
 */
export async function encodeSessionToken(user: PublicUser): Promise<string> {
  const secret = await getAuthSecret();
  const payload: SessionPayload = {
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const signature = signPayload(encodedPayload, secret);
  return `${encodedPayload}.${signature}`;
}

/**
 * Verifies signature and expiration of a signed session token in constant time.
 */
export async function decodeSessionToken(
  token: string,
): Promise<SessionPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }

  const [encodedPayload, providedSignature] = parts;
  if (!encodedPayload || !providedSignature) {
    return null;
  }

  const secret = await getAuthSecret();
  const expectedSignature = signPayload(encodedPayload, secret);

  const providedBuf = Buffer.from(providedSignature, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    ) as Partial<SessionPayload>;

    if (
      !decoded ||
      typeof decoded.sub !== "string" ||
      typeof decoded.name !== "string" ||
      typeof decoded.email !== "string" ||
      !isValidRole(decoded.role) ||
      typeof decoded.exp !== "number" ||
      decoded.exp <= Date.now()
    ) {
      return null;
    }

    return {
      sub: decoded.sub,
      name: decoded.name,
      email: decoded.email,
      role: decoded.role,
      exp: decoded.exp,
    };
  } catch {
    return null;
  }
}
