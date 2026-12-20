import Image from "next/image";
import Link from "next/link";
import { Badge, buttonClasses } from "@/components/ui";

/**
 * Editorial hero section introducing ECOCRAFT with dual primary actions.
 */
export function HeroSection() {
  return (
    <section className="ec-section-sm sm:py-16 lg:py-24">
      <div className="ec-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Badge variant="champagne" size="md" dot>
            Mindful Reuse &amp; Sustainable Craft
          </Badge>

          <h1 className="ec-display mt-5">
            Give Everyday Materials a Thoughtful Second Life.
          </h1>

          <p className="ec-lead mt-5 max-w-xl">
            Identify household waste in plain language, follow beginner-friendly
            upcycling ideas, and discover handmade pieces crafted from reclaimed
            materials.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/reuse-studio"
              className={buttonClasses({ variant: "primary", size: "lg" })}
            >
              Explore Reuse Ideas
            </Link>
            <Link
              href="/marketplace"
              className={buttonClasses({ variant: "outline", size: "lg" })}
            >
              Explore Marketplace
            </Link>
          </div>

          <ul
            aria-label="Core ECOCRAFT principles"
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-ink-muted"
          >
            <li className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-olive"
              />
              Clear waste sorting
            </li>
            <li className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-champagne"
              />
              Beginner-friendly DIY
            </li>
            <li className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-deep-olive"
              />
              Independent eco makers
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-xl border border-champagne/45 bg-surface p-2.5 shadow-elevated sm:p-3.5">
            <div className="overflow-hidden rounded-lg bg-surface-muted">
              <Image
                src="/images/hero-craft.jpg"
                alt="Sunlit craft studio table with upcycled olive glass vessels, a woven natural reed basket, dried eucalyptus branches, and folded unbleached linen"
                width={1200}
                height={900}
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1">
              <p className="ec-caption">
                Reclaimed glass, unbleached cotton &amp; natural reed
              </p>
              <Badge variant="sage" size="sm">
                Circular Craft
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
