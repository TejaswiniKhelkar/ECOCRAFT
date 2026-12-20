import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui";

export interface AuthShellProps {
  badge: string;
  panelTitle: string;
  panelDescription: string;
  title: string;
  subtitle: string;
  footerPrompt: string;
  footerLinkLabel: string;
  footerLinkHref: string;
  children: ReactNode;
}

const AUTH_HIGHLIGHTS = [
  "Save waste sorting guides and DIY projects",
  "Curate your personal upcycling collection",
  "Connect with independent sustainable makers",
] as const;

/**
 * Shared organic minimal two-column shell for ECOCRAFT authentication pages.
 */
export function AuthShell({
  badge,
  panelTitle,
  panelDescription,
  title,
  subtitle,
  footerPrompt,
  footerLinkLabel,
  footerLinkHref,
  children,
}: AuthShellProps) {
  return (
    <div className="mx-auto w-full max-w-4xl py-4 sm:py-8 lg:py-10">
      <div className="grid overflow-hidden rounded-xl border border-border bg-surface shadow-elevated lg:grid-cols-12">
        <aside
          aria-label="ECOCRAFT membership overview"
          className="flex flex-col justify-between gap-8 border-b border-border bg-sage/35 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0"
        >
          <div>
            <Badge variant="champagne" size="md" dot>
              {badge}
            </Badge>

            <h2 className="ec-h2 mt-5">{panelTitle}</h2>
            <p className="ec-body mt-3 text-sm">{panelDescription}</p>
          </div>

          <div>
            <div
              aria-hidden="true"
              className="mb-5 h-0.5 w-12 rounded-full bg-champagne"
            />
            <ul className="space-y-3">
              {AUTH_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-charcoal"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-olive"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section
          aria-labelledby="auth-heading"
          className="p-6 sm:p-8 lg:col-span-7 lg:p-10"
        >
          <h1 id="auth-heading" className="ec-h1">
            {title}
          </h1>
          <p className="ec-body mt-2 text-sm">{subtitle}</p>

          <div className="mt-7">{children}</div>

          <p className="mt-6 border-t border-border pt-5 text-center text-sm text-ink-muted">
            {footerPrompt}{" "}
            <Link
              href={footerLinkHref}
              className="rounded-sm font-medium text-olive underline decoration-olive/40 underline-offset-4 transition-colors hover:text-deep-olive hover:decoration-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
            >
              {footerLinkLabel}
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
