import Link from "next/link";
import type { RefObject } from "react";
import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { EcocraftLogo } from "./ecocraft-logo";

export interface NavbarViewProps {
  items: readonly NavItem[];
  pathname: string | null;
  isMobileMenuOpen: boolean;
  mobileMenuId: string;
  toggleButtonRef?: RefObject<HTMLButtonElement | null>;
  onToggleMobileMenu?: () => void;
  onCloseMobileMenu?: () => void;
  className?: string;
}

/**
 * Determines whether a navigation item matches the active route pathname.
 */
export function isNavItemActive(
  pathname: string | null,
  href: string,
): boolean {
  if (!pathname) {
    return false;
  }

  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function navLinkClasses(
  isActive: boolean,
  layout: "desktop" | "mobile",
): string {
  const base =
    "inline-flex items-center font-sans text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive";

  const sizing =
    layout === "desktop"
      ? "rounded-full px-3.5 py-2 whitespace-nowrap"
      : "w-full min-h-11 rounded-md px-4 py-2.5";

  const state = isActive
    ? "bg-olive text-warm-white shadow-xs hover:bg-deep-olive"
    : "text-charcoal hover:bg-sage/55 hover:text-deep-olive";

  return cn(base, sizing, state);
}

/**
 * Presentational responsive top navigation bar for ECOCRAFT.
 */
export function NavbarView({
  items,
  pathname,
  isMobileMenuOpen,
  mobileMenuId,
  toggleButtonRef,
  onToggleMobileMenu,
  onCloseMobileMenu,
  className,
}: NavbarViewProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-border bg-warm-white/95 backdrop-blur-md",
        className,
      )}
    >
      <div className="ec-container flex h-16 items-center justify-between gap-4 sm:h-18">
        <Link
          href="/"
          aria-label="ECOCRAFT home"
          onClick={onCloseMobileMenu}
          className="group inline-flex shrink-0 items-center rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
        >
          <EcocraftLogo />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={navLinkClasses(active, "desktop")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-controls={mobileMenuId}
          aria-label={
            isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={onToggleMobileMenu}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-warm-white text-charcoal transition-colors duration-150 hover:border-olive hover:bg-sage/45 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive lg:hidden"
        >
          {isMobileMenuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
            >
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
            >
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {isMobileMenuOpen ? (
        <nav
          id={mobileMenuId}
          aria-label="Mobile navigation"
          className="border-t border-border bg-warm-white lg:hidden"
        >
          <ul className="ec-container flex flex-col gap-1 py-3">
            {items.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={onCloseMobileMenu}
                    className={navLinkClasses(active, "mobile")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
