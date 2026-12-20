import type { ReactNode } from "react";
import type { AppNavIconKey } from "@/config/navigation";
import { cn } from "@/lib/cn";

export interface AppNavIconProps {
  name: AppNavIconKey;
  className?: string;
}

const ICONS: Record<AppNavIconKey, ReactNode> = {
  dashboard: (
    <>
      <rect
        x="3.5"
        y="3.5"
        width="7"
        height="7"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <rect
        x="13.5"
        y="3.5"
        width="7"
        height="7"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <rect
        x="3.5"
        y="13.5"
        width="7"
        height="7"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <rect
        x="13.5"
        y="13.5"
        width="7"
        height="7"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.65"
      />
    </>
  ),
  "ai-workspace": (
    <>
      <path
        d="M12 3.5L13.9 8.6L19 10.5L13.9 12.4L12 17.5L10.1 12.4L5 10.5L10.1 8.6L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 16.5L19.2 18.3L21 19L19.2 19.7L18.5 21.5L17.8 19.7L16 19L17.8 18.3L18.5 16.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </>
  ),
  "reuse-studio": (
    <>
      <path
        d="M12 3.5L20 7.75L12 12L4 7.75L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M4 12.25L12 16.5L20 12.25"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 16.75L12 21L20 16.75"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  recycling: (
    <>
      <path
        d="M7.5 18.5H16.5L19.5 13.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 5.5L19 13"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M9.5 5.5L5 13L7.5 17.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  collection: (
    <>
      <path
        d="M6.5 4.5H17.5C18.3 4.5 19 5.2 19 6V20L12 16L5 20V6C5 5.2 5.7 4.5 6.5 4.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
    </>
  ),
  marketplace: (
    <>
      <path
        d="M6.5 8.5H17.5L18.5 19.5H5.5L6.5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.5V7C9 5.34 10.34 4 12 4C13.66 4 15 5.34 15 7V8.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </>
  ),
  community: (
    <>
      <circle
        cx="9"
        cy="9"
        r="3"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M3.5 18.5C3.5 15.8 5.9 14 9 14C12.1 14 14.5 15.8 14.5 18.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M15.5 6.5C17 6.8 18 8 18 9.5C18 11 17 12.2 15.5 12.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M16.5 14.5C18.8 15 20.5 16.5 20.5 18.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </>
  ),
};

/**
 * Minimal stroke icon for ECOCRAFT application sidebar items.
 */
export function AppNavIcon({ name, className }: AppNavIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={cn("h-5 w-5 shrink-0", className)}
    >
      {ICONS[name]}
    </svg>
  );
}
