"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { AppNavItem } from "@/config/navigation";
import { AppSidebar } from "./app-sidebar";
import { AppTopbar } from "./app-topbar";

export interface AppShellClientProps {
  items: readonly AppNavItem[];
  authSlot?: ReactNode;
  children: ReactNode;
}

/**
 * Interactive application shell coordinating top bar, collapsible sidebar, mobile drawer, and main workspace.
 */
export function AppShellClient({
  items,
  authSlot,
  children,
}: AppShellClientProps) {
  const pathname = usePathname();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileDrawerId = useId();
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMobileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    closeMobileButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, [isMobileMenuOpen]);

  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false);
    mobileMenuButtonRef.current?.focus();
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <AppTopbar
        isSidebarCollapsed={isSidebarCollapsed}
        isMobileMenuOpen={isMobileMenuOpen}
        mobileDrawerId={mobileDrawerId}
        mobileMenuButtonRef={mobileMenuButtonRef}
        onToggleSidebar={() => setIsSidebarCollapsed((prev) => !prev)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        authSlot={authSlot}
      />

      <div className="flex flex-1">
        <AppSidebar
          items={items}
          pathname={pathname}
          isCollapsed={isSidebarCollapsed}
          isMobileOpen={isMobileMenuOpen}
          mobileDrawerId={mobileDrawerId}
          onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
          onCloseMobile={handleCloseMobileMenu}
          closeMobileButtonRef={closeMobileButtonRef}
        />

        <main id="main-content" className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-[82rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
