import Link from "next/link";
import { AppNavIcon } from "@/components/app-shell";
import {
  Badge,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { DASHBOARD_QUICK_ACTIONS } from "@/config/dashboard";
import { cn } from "@/lib/cn";

/**
 * Responsive grid of quick action cards providing one-click access across ECOCRAFT.
 */
export function QuickActionCards() {
  return (
    <section aria-labelledby="quick-actions-heading" className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="ec-eyebrow">Quick Actions</span>
          <h2 id="quick-actions-heading" className="ec-h2 mt-1">
            Jump into your workspace
          </h2>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {DASHBOARD_QUICK_ACTIONS.map((action) => (
          <Card
            key={action.id}
            variant={action.featured ? "sage" : "surface"}
            padding="lg"
            interactive
            className={cn(
              "group h-full",
              action.featured && "border-olive/35 bg-sage/35",
            )}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200",
                  action.featured
                    ? "border-olive bg-olive text-warm-white group-hover:bg-deep-olive"
                    : "border-sage bg-sage/55 text-deep-olive group-hover:border-olive group-hover:bg-olive group-hover:text-warm-white",
                )}
              >
                <AppNavIcon name={action.icon} />
              </div>

              <Badge variant={action.badgeVariant} size="sm">
                {action.badgeLabel}
              </Badge>
            </div>

            <CardHeader>
              <CardTitle>{action.title}</CardTitle>
              <CardDescription className="mt-1">
                {action.description}
              </CardDescription>
            </CardHeader>

            <CardFooter className="mt-6">
              <Link
                href={action.href}
                className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-olive transition-colors hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
              >
                <span>{action.ctaLabel}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
