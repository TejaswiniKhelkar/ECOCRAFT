import { Card, CardDescription, CardTitle } from "@/components/ui";
import { HOW_IT_WORKS_STEPS } from "@/config/home";

/**
 * Simple three-step walkthrough explaining the ECOCRAFT workflow.
 */
export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="ec-section border-y border-border bg-surface-muted/70"
    >
      <div className="ec-container">
        <div className="max-w-2xl">
          <span className="ec-eyebrow">How It Works</span>
          <h2 id="how-it-works-heading" className="ec-h1 mt-2">
            Three calm steps from waste to worth
          </h2>
          <p className="ec-lead mt-3">
            Start with one everyday object at home and follow a clear path from
            sorting to mindful craft.
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li key={item.step} className="list-none">
              <Card variant="surface" padding="lg" className="h-full">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne bg-champagne-50 font-mono text-sm font-medium text-charcoal">
                    {item.step}
                  </span>
                  <div
                    aria-hidden="true"
                    className="h-px flex-1 bg-champagne/40"
                  />
                </div>

                <CardTitle className="mt-5">{item.title}</CardTitle>
                <CardDescription className="mt-2">
                  {item.description}
                </CardDescription>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
