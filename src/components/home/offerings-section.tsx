import Link from "next/link";
import type { ReactNode } from "react";
import {
  Card,
  CardDescription,
  CardEyebrow,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { OFFERINGS } from "@/config/home";

const OFFERING_ICONS: Record<string, ReactNode> = {
  "waste-identification": (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.65" />
      <path
        d="M16 16L20 20"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M8.5 11.2C9.4 9.5 11.4 8.7 13.3 9.2C13 11 11.5 12.4 9.6 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  "creative-reuse": (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M12 4.5L14.1 8.8L18.8 9.5L15.4 12.8L16.2 17.5L12 15.3L7.8 17.5L8.6 12.8L5.2 9.5L9.9 8.8L12 4.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "recycling-guidance": (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M7.5 18.5H16.5L19.5 13.5M14.5 5.5L19 13M9.5 5.5L5 13L7.5 17.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

/**
 * Three-column feature overview covering identification, reuse, and recycling.
 */
export function OfferingsSection() {
  return (
    <section
      id="what-we-offer"
      aria-labelledby="offerings-heading"
      className="ec-section border-t border-border/80"
    >
      <div className="ec-container">
        <div className="max-w-2xl">
          <span className="ec-eyebrow">What We Offer</span>
          <h2 id="offerings-heading" className="ec-h1 mt-2">
            Practical tools for everyday sustainability
          </h2>
          <p className="ec-lead mt-3">
            Everything you need to sort confidently, repurpose creatively, and
            keep useful materials out of landfill.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {OFFERINGS.map((item) => (
            <Card
              key={item.id}
              variant="surface"
              padding="lg"
              interactive
              className="group h-full"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-sage bg-sage/55 text-deep-olive transition-colors duration-200 group-hover:border-olive group-hover:bg-olive group-hover:text-warm-white">
                {OFFERING_ICONS[item.id]}
              </div>

              <CardHeader>
                <CardEyebrow>{item.eyebrow}</CardEyebrow>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription className="mt-1">
                  {item.description}
                </CardDescription>
              </CardHeader>

              <CardFooter className="mt-6">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-olive transition-colors hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
                >
                  <span>{item.ctaLabel}</span>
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
      </div>
    </section>
  );
}
