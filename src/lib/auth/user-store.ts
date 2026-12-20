import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { isValidRole, type UserRole } from "./roles";
import { normalizeEmail, type PublicUser } from "./validation";

export interface StoredUser extends PublicUser {
  passwordHash: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), ".ecocraft-data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

let writeQueue: Promise<unknown> = Promise.resolve();

function enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(task, task);
  writeQueue = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

async function readUsersFile(): Promise<StoredUser[]> {
  try {
    const raw = await readFile(USERS_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async function writeUsersFile(users: StoredUser[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${USERS_FILE}.${randomUUID()}.tmp`;
  await writeFile(tempFile, JSON.stringify(users, null, 2), {
    encoding: "utf8",
    mode: 0o600,
  });
  await rename(tempFile, USERS_FILE);
}

/**
 * Strips sensitive fields and normalizes role before exposing a user outside auth modules.
 */
export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: isValidRole(user.role) ? user.role : "USER",
  };
}

/**
 * Finds a registered user by normalized email address.
 */
export async function findUserByEmail(
  email: string,
): Promise<StoredUser | null> {
  const normalized = normalizeEmail(email);
  const users = await readUsersFile();
  return users.find((user) => user.email === normalized) ?? null;
}

/**
 * Finds a registered user by unique identifier.
 */
export async function findUserById(id: string): Promise<StoredUser | null> {
  const users = await readUsersFile();
  return users.find((user) => user.id === id) ?? null;
}

/**
 * Creates and persists a new user record atomically, rejecting duplicate emails.
 */
export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
  role?: UserRole;
}): Promise<StoredUser> {
  return enqueueWrite(async () => {
    const normalizedEmail = normalizeEmail(input.email);
    const users = await readUsersFile();

    if (users.some((user) => user.email === normalizedEmail)) {
      throw new Error("DUPLICATE_EMAIL");
    }

    const newUser: StoredUser = {
      id: randomUUID(),
      name: input.name.trim(),
      email: normalizedEmail,
      role: isValidRole(input.role) ? input.role : "USER",
      passwordHash: input.passwordHash,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    await writeUsersFile(users);
    return newUser;
  });
}
