import Link from "next/link";
import { EcocraftLogo } from "@/components/navigation";
import {
  FOOTER_LINK_GROUPS,
  FOOTER_SOCIAL_PLACEHOLDERS,
} from "@/config/home";

/**
 * Minimal ECOCRAFT site footer with brand overview, route links, and social placeholders.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted/60">
      <div className="ec-container py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              aria-label="ECOCRAFT home"
              className="group inline-flex items-center rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
            >
              <EcocraftLogo />
            </Link>

            <p className="ec-body mt-4 max-w-sm text-sm">
              ECOCRAFT helps everyday makers identify household materials,
              repurpose them with care, and discover sustainable handmade
              creations.
            </p>

            <div
              aria-hidden="true"
              className="mt-5 h-0.5 w-12 rounded-full bg-champagne"
            />
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.heading}>
                <h2 className="ec-eyebrow text-deep-olive">{group.heading}</h2>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="rounded-sm text-sm text-ink-muted transition-colors hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h2 className="ec-eyebrow text-deep-olive">Follow</h2>
            <p className="ec-caption mt-4">
              Community channels opening soon.
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {FOOTER_SOCIAL_PLACEHOLDERS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={`${social.label} (coming soon)`}
                    title="Coming soon"
                    className="inline-flex items-center rounded-full border border-border-strong bg-warm-white px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-olive hover:bg-sage/45 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 ECOCRAFT. Crafted for mindful reuse.</p>
          <p>Sustainable craft · Circular living</p>
        </div>
      </div>
    </footer>
  );
}
