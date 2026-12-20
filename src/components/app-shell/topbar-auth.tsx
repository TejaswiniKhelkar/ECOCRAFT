import { getSessionUser } from "@/lib/auth/session";
import { TopbarUserMenu } from "./topbar-user-menu";

/**
 * Server Component reading the signed HTTP-only session cookie for the top navigation bar.
 */
export async function TopbarAuth() {
  const user = await getSessionUser();
  return <TopbarUserMenu user={user} />;
}
