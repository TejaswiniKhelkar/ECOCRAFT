import { NextResponse, type NextRequest } from "next/server";
import {
  AUTH_ENTRY_ROUTES,
  getRequiredRolesForPath,
  hasRole,
} from "@/lib/auth/roles";
import { decodeSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth/token";

/**
 * Optimistic route-level authentication and role-based access control proxy.
 * Authoritative server checks are enforced in `src/lib/auth/dal.ts`.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const requiredRoles = getRequiredRolesForPath(pathname);
  const isAuthEntry = (AUTH_ENTRY_ROUTES as readonly string[]).includes(
    pathname,
  );

  if (!requiredRoles && !isAuthEntry) {
    return NextResponse.next();
  }

  const rawCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = rawCookie ? await decodeSessionToken(rawCookie) : null;

  if (requiredRoles) {
    if (!session) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    if (!hasRole(session.role, requiredRoles)) {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
  }

  if (isAuthEntry && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|images/|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)",
  ],
};
