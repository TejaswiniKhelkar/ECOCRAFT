import { cn } from "@/lib/cn";

export interface EcocraftLogoProps {
  showWordmark?: boolean;
  className?: string;
}

/**
 * ECOCRAFT botanical emblem and serif brand wordmark.
 */
export function EcocraftLogo({
  showWordmark = true,
  className,
}: EcocraftLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-olive text-warm-white shadow-xs transition-colors duration-150 group-hover:bg-deep-olive">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
        >
          <path
            d="M19.5 4.5C13.5 4.5 8.5 7.2 6.4 12.2C5.6 14.1 5.5 16.3 6 18.2C7.9 18.7 10.1 18.6 12 17.8C17 15.7 19.5 10.5 19.5 4.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 18.2C8.4 15.6 11.4 13.1 15 10.8"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <circle cx="15.5" cy="8.5" r="1.1" fill="#D7DFC0" />
        </svg>
      </span>
      {showWordmark ? (
        <span className="font-serif text-xl font-medium tracking-tight text-charcoal transition-colors duration-150 group-hover:text-deep-olive">
          ECOCRAFT
        </span>
      ) : null}
    </span>
  );
}
