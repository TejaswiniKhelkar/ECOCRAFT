import Link from "next/link";
import { AppNavIcon } from "@/components/app-shell";
import { Badge, Card, buttonClasses } from "@/components/ui";
import { ROLE_META } from "@/lib/auth/roles";
import type { PublicUser } from "@/lib/auth/validation";
import { QuickActionCards } from "./quick-action-cards";
import { WorkspaceOverview } from "./workspace-overview";

export interface DashboardViewProps {
  user: PublicUser;
}

/**
 * Clean ECOCRAFT user dashboard layout with AI Workspace entry point and quick actions.
 */
export function DashboardView({ user }: DashboardViewProps) {
  const firstName = user.name.trim().split(/\s+/)[0] || user.name;

  return (
    <div className="space-y-8 pb-8">
      <header className="flex flex-col gap-5 border-b border-border pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="sage" size="md" dot>
              {ROLE_META[user.role].label}
            </Badge>
            <span className="ec-caption">ECOCRAFT Workspace</span>
          </div>

          <h1 className="ec-h1 mt-3">Welcome back, {firstName}</h1>
          <p className="ec-lead mt-2 max-w-2xl">
            Navigate your sustainable craft tools, revisit saved guides, or
            head directly into the AI Workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/ai-workspace"
            className={buttonClasses({ variant: "primary", size: "md" })}
          >
            <AppNavIcon name="ai-workspace" className="h-4 w-4" />
            <span>Open AI Workspace</span>
          </Link>
          <Link
            href="/collection"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            Saved Collection
          </Link>
        </div>
      </header>

      <Card
        variant="sage"
        padding="lg"
        className="border-champagne/50 bg-linear-to-br from-sage/55 via-warm-white to-champagne-50/70 sm:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Badge variant="champagne" size="sm" dot>
              AI Workspace
            </Badge>
            <h2 className="ec-h2 mt-3">
              Ready to explore what an everyday item can become?
            </h2>
            <p className="ec-body mt-2">
              Move into the dedicated AI Workspace interface designed for
              identifying household materials, discovering creative reuse paths,
              and checking sorting steps.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/ai-workspace"
              className={buttonClasses({ variant: "primary", size: "lg" })}
            >
              Go to AI Workspace →
            </Link>
          </div>
        </div>
      </Card>

      <QuickActionCards />

      <WorkspaceOverview user={user} />
    </div>
  );
}
