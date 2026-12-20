import Image from "next/image";
import Link from "next/link";
import {
  Badge,
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
  buttonClasses,
} from "@/components/ui";
import { MARKETPLACE_CREATIONS } from "@/config/home";

/**
 * Curated showcase of sustainable handmade and upcycled creations.
 */
export function MarketplaceSection() {
  return (
    <section
      id="marketplace"
      aria-labelledby="marketplace-heading"
      className="ec-section"
    >
      <div className="ec-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="ec-eyebrow">EcoCraft Marketplace</span>
            <h2 id="marketplace-heading" className="ec-h1 mt-2">
              Sustainable handmade &amp; upcycled creations
            </h2>
            <p className="ec-lead mt-3">
              Thoughtful everyday objects crafted by independent makers from
              reclaimed glass, textiles, and cotton paper.
            </p>
          </div>

          <Link
            href="/marketplace"
            className={buttonClasses({
              variant: "outline",
              size: "md",
              className: "self-start sm:self-auto",
            })}
          >
            Explore Marketplace
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MARKETPLACE_CREATIONS.map((creation) => (
            <Card
              key={creation.id}
              variant="surface"
              padding="none"
              interactive
              className="group h-full overflow-hidden"
            >
              <div className="aspect-square overflow-hidden border-b border-border bg-surface-muted">
                <Image
                  src={creation.imageSrc}
                  alt={creation.imageAlt}
                  width={800}
                  height={800}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="champagne" size="sm">
                    {creation.material}
                  </Badge>
                  <span className="font-serif text-lg font-medium text-charcoal">
                    {creation.price}
                  </span>
                </div>

                <CardTitle>{creation.title}</CardTitle>
                <CardDescription>{creation.description}</CardDescription>

                <CardFooter className="mt-auto justify-between pt-4">
                  <span className="ec-caption">By {creation.maker}</span>
                  <Link
                    href={creation.href}
                    className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-olive transition-colors hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
                  >
                    <span>View piece</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
