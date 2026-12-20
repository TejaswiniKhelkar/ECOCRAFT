export const USER_ROLES = ["USER", "ARTISAN", "COLLECTOR", "ADMIN"] as const;

export type UserRole = (typeof USER_ROLES)[number];

export const SELF_REGISTER_ROLES = ["USER", "ARTISAN", "COLLECTOR"] as const;

export type SelfRegisterRole = (typeof SELF_REGISTER_ROLES)[number];

export type Permission =
  | "waste:identify"
  | "reuse:browse"
  | "reuse:publish"
  | "recycling:browse"
  | "recycling:coordinate"
  | "collection:manage"
  | "collection:pickup"
  | "marketplace:browse"
  | "marketplace:sell"
  | "community:participate"
  | "admin:manage_users"
  | "admin:moderate";

export interface RoleMetadata {
  label: string;
  shortLabel: string;
  description: string;
}

export const ROLE_META: Record<UserRole, RoleMetadata> = {
  USER: {
    label: "Community Member",
    shortLabel: "User",
    description:
      "Explore waste sorting guides, save upcycling ideas, and shop handmade creations.",
  },
  ARTISAN: {
    label: "Eco Artisan",
    shortLabel: "Artisan",
    description:
      "Publish DIY reuse projects and showcase upcycled pieces in the Marketplace.",
  },
  COLLECTOR: {
    label: "Material Collector",
    shortLabel: "Collector",
    description:
      "Coordinate material drop-offs, collections, and local recycling streams.",
  },
  ADMIN: {
    label: "Platform Admin",
    shortLabel: "Admin",
    description:
      "Oversee community safety, role approvals, and platform operations.",
  },
};

const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  USER: [
    "waste:identify",
    "reuse:browse",
    "recycling:browse",
    "collection:manage",
    "marketplace:browse",
    "community:participate",
  ],
  ARTISAN: [
    "waste:identify",
    "reuse:browse",
    "reuse:publish",
    "recycling:browse",
    "collection:manage",
    "marketplace:browse",
    "marketplace:sell",
    "community:participate",
  ],
  COLLECTOR: [
    "waste:identify",
    "reuse:browse",
    "recycling:browse",
    "recycling:coordinate",
    "collection:manage",
    "collection:pickup",
    "marketplace:browse",
    "community:participate",
  ],
  ADMIN: [
    "waste:identify",
    "reuse:browse",
    "reuse:publish",
    "recycling:browse",
    "recycling:coordinate",
    "collection:manage",
    "collection:pickup",
    "marketplace:browse",
    "marketplace:sell",
    "community:participate",
    "admin:manage_users",
    "admin:moderate",
  ],
};

export interface ProtectedRouteRule {
  prefix: string;
  allowedRoles: readonly UserRole[];
}

/**
 * Centralized route access rules evaluated by both Proxy and server DAL checks.
 */
export const PROTECTED_ROUTE_RULES: readonly ProtectedRouteRule[] = [
  { prefix: "/admin", allowedRoles: ["ADMIN"] },
  { prefix: "/artisan", allowedRoles: ["ARTISAN", "ADMIN"] },
  { prefix: "/collector", allowedRoles: ["COLLECTOR", "ADMIN"] },
  {
    prefix: "/dashboard",
    allowedRoles: ["USER", "ARTISAN", "COLLECTOR", "ADMIN"],
  },
  {
    prefix: "/ai-workspace",
    allowedRoles: ["USER", "ARTISAN", "COLLECTOR", "ADMIN"],
  },
  {
    prefix: "/collection",
    allowedRoles: ["USER", "ARTISAN", "COLLECTOR", "ADMIN"],
  },
] as const;

export const AUTH_ENTRY_ROUTES = ["/login", "/register"] as const;

/**
 * Type guard verifying whether a value is a recognized ECOCRAFT role.
 */
export function isValidRole(value: unknown): value is UserRole {
  return (
    typeof value === "string" &&
    (USER_ROLES as readonly string[]).includes(value)
  );
}

/**
 * Type guard verifying whether a role is allowed during self-service registration.
 */
export function isSelfRegisterRole(value: unknown): value is SelfRegisterRole {
  return (
    typeof value === "string" &&
    (SELF_REGISTER_ROLES as readonly string[]).includes(value)
  );
}

/**
 * Checks whether a user's role satisfies at least one allowed role.
 */
export function hasRole(
  userRole: UserRole,
  allowedRoles: readonly UserRole[],
): boolean {
  return allowedRoles.includes(userRole);
}

/**
 * Checks whether a role grants a specific capability permission.
 */
export function hasPermission(
  userRole: UserRole,
  permission: Permission,
): boolean {
  return ROLE_PERMISSIONS[userRole].includes(permission);
}

/**
 * Returns the allowed roles for a pathname if it is protected, or null if public.
 */
export function getRequiredRolesForPath(
  pathname: string,
): readonly UserRole[] | null {
  const matched = PROTECTED_ROUTE_RULES.find(
    (rule) =>
      pathname === rule.prefix || pathname.startsWith(`${rule.prefix}/`),
  );
  return matched ? matched.allowedRoles : null;
}

/**
 * Ensures post-auth redirect targets stay strictly local to prevent open redirects.
 */
export function sanitizeRedirectPath(
  redirectTo: string | null | undefined,
  fallback = "/",
): string {
  if (!redirectTo) {
    return fallback;
  }

  const trimmed = redirectTo.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
  }

  return trimmed;
}
