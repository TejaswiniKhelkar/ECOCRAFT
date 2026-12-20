"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { logoutAction } from "@/app/actions/auth";
import { Badge, buttonClasses } from "@/components/ui";
import { ROLE_META } from "@/lib/auth/roles";
import type { PublicUser } from "@/lib/auth/validation";

export interface TopbarUserMenuProps {
  user: PublicUser | null;
}

function getUserInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "EC";
  }
  const first = parts[0]?.[0] ?? "";
  const second = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + second).toUpperCase() || "EC";
}

/**
 * Displays Sign In / Register actions when signed out, or the authenticated user menu when signed in.
 */
export function TopbarUserMenu({ user }: TopbarUserMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/login"
          className={buttonClasses({ variant: "ghost", size: "sm" })}
        >
          Sign in
        </Link>
        <Link
          href="/register"
          className={buttonClasses({
            variant: "primary",
            size: "sm",
            className: "hidden sm:inline-flex",
          })}
        >
          Register
        </Link>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={isMenuOpen}
        aria-haspopup="menu"
        aria-label="User profile menu"
        onClick={() => setIsMenuOpen((prev) => !prev)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3 pl-1.5 text-left transition-colors duration-150 hover:border-olive hover:bg-sage/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
      >
        <span
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-sage text-xs font-semibold text-deep-olive"
        >
          {getUserInitials(user.name)}
        </span>
        <span className="hidden max-w-32 truncate text-sm font-medium text-charcoal sm:inline">
          {user.name}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="hidden h-4 w-4 text-ink-muted sm:block"
        >
          <path
            d="M6 8L10 12L14 8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isMenuOpen ? (
        <div
          role="menu"
          aria-label="User account"
          className="absolute top-12 right-0 z-40 w-64 rounded-xl border border-border bg-surface p-2 shadow-elevated"
        >
          <div className="border-b border-border px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm font-medium text-charcoal">
                {user.name}
              </p>
              <Badge variant="sage" size="sm">
                {ROLE_META[user.role].shortLabel}
              </Badge>
            </div>
            <p className="ec-caption mt-0.5 truncate">{user.email}</p>
          </div>
          <div className="mt-1.5 space-y-0.5">
            <Link
              href="/dashboard"
              role="menuitem"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-sage/50 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
            >
              Dashboard
            </Link>
            <Link
              href="/ai-workspace"
              role="menuitem"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-sage/50 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
            >
              AI Workspace
            </Link>
            <Link
              href="/collection"
              role="menuitem"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-sage/50 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
            >
              Saved Collection
            </Link>
            <form action={logoutAction} className="border-t border-border pt-1.5">
              <button
                type="submit"
                role="menuitem"
                className="flex w-full items-center rounded-lg px-3 py-2 text-left text-sm font-medium text-danger transition-colors hover:bg-danger-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
