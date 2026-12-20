import { redirect } from "next/navigation";
import { cache } from "react";
import {
  hasPermission,
  hasRole,
  type Permission,
  type UserRole,
} from "./roles";
import { getSessionUser } from "./session";
import type { PublicUser } from "./validation";

/**
 * Memoized optional session lookup for Server Components within a single render pass.
 */
export const getOptionalUser = cache(
  async (): Promise<PublicUser | null> => {
    return getSessionUser();
  },
);

/**
 * Authoritative server-side session verification; redirects to login if unauthenticated.
 */
export const verifySession = cache(
  async (redirectTo?: string): Promise<PublicUser> => {
    const user = await getSessionUser();
    if (!user) {
      const target = redirectTo
        ? `/login?redirect=${encodeURIComponent(redirectTo)}`
        : "/login";
      redirect(target);
    }
    return user;
  },
);

/**
 * Authoritative server-side role guard for protected pages and Server Actions.
 */
export async function requireRole(
  allowedRoles: readonly UserRole[],
  redirectTo?: string,
): Promise<PublicUser> {
  const user = await verifySession(redirectTo);
  if (!hasRole(user.role, allowedRoles)) {
    redirect("/unauthorized");
  }
  return user;
}

/**
 * Authoritative server-side capability permission guard for protected actions and data access.
 */
export async function requirePermission(
  permission: Permission,
  redirectTo?: string,
): Promise<PublicUser> {
  const user = await verifySession(redirectTo);
  if (!hasPermission(user.role, permission)) {
    redirect("/unauthorized");
  }
  return user;
}
