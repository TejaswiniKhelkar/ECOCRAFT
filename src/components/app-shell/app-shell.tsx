import { Suspense, type ReactNode } from "react";
import { APP_NAV_ITEMS, type AppNavItem } from "@/config/navigation";
import { AppShellClient } from "./app-shell-client";
import { AppSidebar } from "./app-sidebar";
import { AppTopbar } from "./app-topbar";
import { TopbarAuth } from "./topbar-auth";

export interface AppShellProps {
  items?: readonly AppNavItem[];
  children: ReactNode;
}

/**
 * Main ECOCRAFT application layout shell with Suspense-wrapped route and session state.
 */
export function AppShell({
  items = APP_NAV_ITEMS,
  children,
}: AppShellProps) {
  const authSlot = (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className="h-10 w-24 animate-pulse rounded-full bg-surface-muted"
        />
      }
    >
      <TopbarAuth />
    </Suspense>
  );

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-canvas text-ink">
          <AppTopbar
            isSidebarCollapsed={false}
            isMobileMenuOpen={false}
            mobileDrawerId="ecocraft-app-drawer"
          />
          <div className="flex flex-1">
            <AppSidebar
              items={items}
              pathname={null}
              isCollapsed={false}
              isMobileOpen={false}
              mobileDrawerId="ecocraft-app-drawer"
            />
            <main id="main-content" className="min-w-0 flex-1">
              <div className="mx-auto w-full max-w-[82rem] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                {children}
              </div>
            </main>
          </div>
        </div>
      }
    >
      <AppShellClient items={items} authSlot={authSlot}>
        {children}
      </AppShellClient>
    </Suspense>
  );
}
