import Link from "next/link";
import { AppNavIcon } from "@/components/app-shell";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  buttonClasses,
} from "@/components/ui";
import type { PublicUser } from "@/lib/auth/validation";

export interface AiWorkspaceViewProps {
  user: PublicUser;
}

const WORKSPACE_MODES = [
  {
    title: "Material Identification",
    description:
      "Designed for identifying household containers, fibers, and packaging types.",
  },
  {
    title: "Creative Reuse Ideas",
    description:
      "Structured to suggest beginner-friendly DIY projects based on available items.",
  },
  {
    title: "Recycling Preparation",
    description:
      "Built to surface rinsing, separation, and local disposal guidance.",
  },
] as const;

const WORKSPACE_LINKS = [
  { label: "Back to Dashboard", href: "/dashboard" },
  { label: "Open Reuse Studio", href: "/reuse-studio" },
  { label: "View Recycling Guide", href: "/recycling" },
  { label: "Saved Collection", href: "/collection" },
] as const;

/**
 * Clean interface shell for the ECOCRAFT AI Workspace (UI and navigation only).
 */
export function AiWorkspaceView({ user }: AiWorkspaceViewProps) {
  return (
    <div className="space-y-8 pb-8">
      <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-olive transition-colors hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
            >
              <span aria-hidden="true">←</span>
              <span>Dashboard</span>
            </Link>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <Badge variant="champagne" size="sm" dot>
              Interface Ready
            </Badge>
          </div>

          <h1 className="ec-h1 mt-3">AI Workspace</h1>
          <p className="ec-lead mt-2 max-w-2xl">
            A calm workspace interface prepared for material identification and
            guided upcycling workflows.
          </p>
        </div>

        <Badge variant="sage" size="md">
          Signed in as {user.name}
        </Badge>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card variant="surface" padding="lg" className="lg:col-span-8">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sage/60 text-deep-olive">
                  <AppNavIcon name="ai-workspace" className="h-4.5 w-4.5" />
                </span>
                <CardTitle>Workspace Canvas</CardTitle>
              </div>
              <Badge variant="neutral" size="sm">
                UI Only · AI Pending
              </Badge>
            </div>
            <CardDescription className="mt-2">
              This workspace layout organizes the input area and focus modes. AI
              analysis will be connected in a future step.
            </CardDescription>
          </CardHeader>

          <CardContent className="mt-6 space-y-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {WORKSPACE_MODES.map((mode) => (
                <div
                  key={mode.title}
                  className="rounded-lg border border-border bg-warm-white p-4"
                >
                  <p className="text-sm font-semibold text-charcoal">
                    {mode.title}
                  </p>
                  <p className="ec-caption mt-1">{mode.description}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-dashed border-border-strong bg-warm-white p-6">
              <p className="text-sm font-medium text-charcoal">
                Material Input Area
              </p>
              <p className="ec-caption mt-1">
                Describe an everyday item or upload a photo once the AI engine
                is enabled.
              </p>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
                <Input
                  label="Item description"
                  placeholder="e.g., Clear glass olive oil bottle with metal cap"
                  disabled
                  containerClassName="flex-1"
                />
                <Button type="button" variant="primary" size="md" disabled>
                  Analyze Item
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="muted" padding="lg" className="lg:col-span-4">
          <CardHeader>
            <span className="ec-eyebrow">Navigation</span>
            <CardTitle className="mt-1">Explore related tools</CardTitle>
            <CardDescription>
              Move smoothly between your dashboard and sustainable craft areas.
            </CardDescription>
          </CardHeader>

          <CardContent className="mt-5">
            <nav aria-label="Workspace quick navigation" className="space-y-2">
              {WORKSPACE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={buttonClasses({
                    variant: "outline",
                    size: "md",
                    fullWidth: true,
                    shape: "rounded",
                    className: "justify-between bg-surface",
                  })}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </nav>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
