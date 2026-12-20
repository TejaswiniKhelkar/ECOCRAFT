import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  buttonClasses,
} from "@/components/ui";
import { WORKSPACE_GUIDE_STEPS } from "@/config/dashboard";
import { ROLE_META } from "@/lib/auth/roles";
import type { PublicUser } from "@/lib/auth/validation";

export interface WorkspaceOverviewProps {
  user: PublicUser;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "EC";
  }
  const first = parts[0]?.[0] ?? "";
  const second = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + second).toUpperCase() || "EC";
}

/**
 * Clean workspace getting-started guide paired with the authenticated user's profile summary.
 */
export function WorkspaceOverview({ user }: WorkspaceOverviewProps) {
  const roleMeta = ROLE_META[user.role];

  return (
    <section
      aria-label="Workspace overview and account summary"
      className="grid gap-6 lg:grid-cols-12"
    >
      <Card variant="surface" padding="lg" className="lg:col-span-7">
        <CardHeader>
          <span className="ec-eyebrow">Getting Started</span>
          <CardTitle className="ec-h2 mt-1">
            Your sustainable craft path
          </CardTitle>
          <CardDescription>
            Follow these simple entry points to explore ECOCRAFT at your own
            pace.
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-6 gap-4">
          <ol className="space-y-3">
            {WORKSPACE_GUIDE_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col gap-3 rounded-lg border border-border bg-warm-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-champagne bg-champagne-50 font-mono text-xs font-medium text-charcoal">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="ec-caption mt-0.5">{item.description}</p>
                  </div>
                </div>

                <Link
                  href={item.href}
                  className={buttonClasses({
                    variant: "outline",
                    size: "sm",
                    className: "self-start sm:shrink-0 sm:self-center",
                  })}
                >
                  {item.actionLabel}
                </Link>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card variant="muted" padding="lg" className="lg:col-span-5">
        <CardHeader>
          <span className="ec-eyebrow">Account Profile</span>
          <div className="mt-2 flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-olive/20 bg-sage font-serif text-lg font-medium text-deep-olive"
            >
              {getInitials(user.name)}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="truncate">{user.name}</CardTitle>
                <Badge variant="olive" size="sm">
                  {roleMeta.shortLabel}
                </Badge>
              </div>
              <p className="ec-caption truncate">{user.email}</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="mt-5">
          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="text-xs font-semibold tracking-wider text-olive uppercase">
              Active Role · {roleMeta.label}
            </p>
            <p className="ec-body mt-1.5 text-sm">{roleMeta.description}</p>
          </div>
        </CardContent>

        <CardFooter className="mt-6 flex-wrap justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/marketplace"
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              Marketplace
            </Link>
            <Link
              href="/community"
              className={buttonClasses({ variant: "ghost", size: "sm" })}
            >
              Community
            </Link>
          </div>

          <form action={logoutAction}>
            <Button type="submit" variant="secondary" size="sm">
              Sign out
            </Button>
          </form>
        </CardFooter>
      </Card>
    </section>
  );
}
