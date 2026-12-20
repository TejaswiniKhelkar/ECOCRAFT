import Link from "next/link";
import { Badge, Card, buttonClasses } from "@/components/ui";

/**
 * Community introduction section with a primary call to action.
 */
export function CommunitySection() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="pb-16 sm:pb-24"
    >
      <div className="ec-container">
        <Card
          variant="sage"
          padding="lg"
          className="border-sage bg-sage/40 sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Badge variant="olive" size="md">
                ECOCRAFT Community
              </Badge>
              <h2 id="community-heading" className="ec-h1 mt-4">
                Learn, share, and build circular habits together
              </h2>
              <p className="ec-lead mt-3 max-w-2xl">
                Connect with curious beginners and experienced makers to swap
                practical reuse projects, ask sorting questions, and celebrate
                thoughtful, low-waste living.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/community"
                className={buttonClasses({ variant: "primary", size: "lg" })}
              >
                Join the Community
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
