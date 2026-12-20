"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { EcocraftLogo } from "@/components/navigation";
import { Badge, buttonClasses } from "@/components/ui";
import { AppNavIcon } from "./app-nav-icon";

export interface AppTopbarProps {
  isSidebarCollapsed: boolean;
  isMobileMenuOpen: boolean;
  mobileDrawerId: string;
  mobileMenuButtonRef?: RefObject<HTMLButtonElement | null>;
  onToggleSidebar?: () => void;
  onOpenMobileMenu?: () => void;
  authSlot?: ReactNode;
}

/**
 * Clean application top bar with ECOCRAFT branding, sidebar controls, notifications, and profile area.
 */
export function AppTopbar({
  isSidebarCollapsed,
  isMobileMenuOpen,
  mobileDrawerId,
  mobileMenuButtonRef,
  onToggleSidebar,
  onOpenMobileMenu,
  authSlot,
}: AppTopbarProps) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isNotificationsOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target as Node)
      ) {
        setIsNotificationsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsNotificationsOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isNotificationsOpen]);

  return (
    <header className="sticky top-0 z-30 h-16 w-full border-b border-border bg-warm-white/95 backdrop-blur-md">
      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            ref={mobileMenuButtonRef}
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-controls={mobileDrawerId}
            aria-label="Open navigation menu"
            onClick={onOpenMobileMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-charcoal transition-colors duration-150 hover:border-olive hover:bg-sage/45 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive lg:hidden"
          >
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
          </button>

          <button
            type="button"
            aria-expanded={!isSidebarCollapsed}
            aria-label={
              isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
            }
            title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={onToggleSidebar}
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-ink-muted transition-colors duration-150 hover:border-olive hover:bg-sage/45 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive lg:inline-flex"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5"
            >
              <rect
                x="3.5"
                y="4.5"
                width="17"
                height="15"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.65"
              />
              <path
                d="M9.5 4.5V19.5"
                stroke="currentColor"
                strokeWidth="1.65"
              />
            </svg>
          </button>

          <Link
            href="/"
            aria-label="ECOCRAFT home"
            className="group inline-flex items-center rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
          >
            <EcocraftLogo />
          </Link>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/ai-workspace"
            className={buttonClasses({
              variant: "secondary",
              size: "sm",
              className: "hidden md:inline-flex",
            })}
          >
            <AppNavIcon name="ai-workspace" className="h-4 w-4 text-deep-olive" />
            <span>AI Workspace</span>
          </Link>

          <div ref={notificationsRef} className="relative">
            <button
              type="button"
              aria-expanded={isNotificationsOpen}
              aria-haspopup="dialog"
              aria-label="Notifications"
              onClick={() => setIsNotificationsOpen((prev) => !prev)}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-charcoal transition-colors duration-150 hover:border-olive hover:bg-sage/40 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-4.5 w-4.5"
              >
                <path
                  d="M6.5 16.5H17.5L16.3 14.5V10.5C16.3 8.1 14.4 6.2 12 6.2C9.6 6.2 7.7 8.1 7.7 10.5V14.5L6.5 16.5Z"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.2 18.8C10.6 19.4 11.2 19.8 12 19.8C12.8 19.8 13.4 19.4 13.8 18.8"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
              </svg>
              <span
                aria-hidden="true"
                className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-champagne ring-2 ring-surface"
              />
            </button>

            {isNotificationsOpen ? (
              <div
                role="dialog"
                aria-label="Notifications"
                className="absolute top-12 right-0 z-40 w-72 rounded-xl border border-border bg-surface p-4 shadow-elevated sm:w-80"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
                  <p className="font-serif text-base font-medium text-charcoal">
                    Notifications
                  </p>
                  <Badge variant="sage" size="sm">
                    Up to date
                  </Badge>
                </div>
                <p className="ec-caption mt-3">
                  You have no new notifications. Updates from your reuse
                  projects and community threads will appear here.
                </p>
              </div>
            ) : null}
          </div>

          {authSlot}
        </div>
      </div>
    </header>
  );
}
