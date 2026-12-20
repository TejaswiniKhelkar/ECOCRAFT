import Link from "next/link";
import type { RefObject } from "react";
import { EcocraftLogo, isNavItemActive } from "@/components/navigation";
import type { AppNavItem } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { AppNavIcon } from "./app-nav-icon";

export interface AppSidebarProps {
  items: readonly AppNavItem[];
  pathname: string | null;
  isCollapsed: boolean;
  isMobileOpen: boolean;
  mobileDrawerId: string;
  onToggleCollapse?: () => void;
  onCloseMobile?: () => void;
  closeMobileButtonRef?: RefObject<HTMLButtonElement | null>;
}

interface SidebarNavListProps {
  items: readonly AppNavItem[];
  pathname: string | null;
  collapsed: boolean;
  onItemSelect?: () => void;
}

function SidebarNavList({
  items,
  pathname,
  collapsed,
  onItemSelect,
}: SidebarNavListProps) {
  const workspaceItems = items.filter((item) => item.group === "workspace");
  const ecosystemItems = items.filter((item) => item.group === "ecosystem");

  const renderGroup = (
    groupItems: readonly AppNavItem[],
    heading: string,
    showDivider: boolean,
  ) => (
    <div className={cn(showDivider && "mt-4 border-t border-border pt-4")}>
      {!collapsed ? (
        <p className="mb-2 px-3 text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-subtle uppercase">
          {heading}
        </p>
      ) : null}
      <ul className="space-y-1">
        {groupItems.map((item) => {
          const active = isNavItemActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={collapsed ? item.label : undefined}
                title={collapsed ? item.label : undefined}
                onClick={onItemSelect}
                className={cn(
                  "group flex min-h-10 items-center rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive",
                  collapsed
                    ? "justify-center px-2 py-2.5"
                    : "gap-3 px-3 py-2.5",
                  active
                    ? "bg-olive text-warm-white shadow-xs hover:bg-deep-olive"
                    : "text-charcoal/85 hover:bg-sage/55 hover:text-deep-olive",
                )}
              >
                <AppNavIcon
                  name={item.icon}
                  className={cn(
                    "transition-colors duration-150",
                    active
                      ? "text-warm-white"
                      : "text-ink-muted group-hover:text-deep-olive",
                  )}
                />
                {!collapsed ? (
                  <span className="truncate">{item.label}</span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <nav aria-label="Application navigation" className="flex-1 overflow-y-auto">
      {renderGroup(workspaceItems, "Workspace", false)}
      {renderGroup(ecosystemItems, "Network", true)}
    </nav>
  );
}

/**
 * Responsive application sidebar with desktop collapse support and accessible mobile drawer.
 */
export function AppSidebar({
  items,
  pathname,
  isCollapsed,
  isMobileOpen,
  mobileDrawerId,
  onToggleCollapse,
  onCloseMobile,
  closeMobileButtonRef,
}: AppSidebarProps) {
  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        aria-label="Workspace sidebar"
        className={cn(
          "hidden shrink-0 border-r border-border bg-warm-white transition-[width] duration-200 ease-out lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col",
          isCollapsed ? "w-[4.5rem]" : "w-64",
        )}
      >
        <div
          className={cn(
            "flex flex-1 flex-col overflow-hidden py-5",
            isCollapsed ? "px-2.5" : "px-3.5",
          )}
        >
          <SidebarNavList
            items={items}
            pathname={pathname}
            collapsed={isCollapsed}
          />
        </div>

        <div
          className={cn(
            "border-t border-border py-3",
            isCollapsed ? "px-2.5" : "px-3.5",
          )}
        >
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-expanded={!isCollapsed}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "flex min-h-10 w-full items-center rounded-lg text-sm font-medium text-ink-muted transition-colors duration-150 hover:bg-sage/45 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive",
              isCollapsed ? "justify-center px-2" : "gap-2.5 px-3",
            )}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className={cn(
                "h-4.5 w-4.5 shrink-0 transition-transform duration-200",
                isCollapsed && "rotate-180",
              )}
            >
              <path
                d="M15 6L9 12L15 18"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {!isCollapsed ? <span>Collapse sidebar</span> : null}
          </button>
        </div>
      </aside>

      {/* Mobile slide-over navigation drawer */}
      {isMobileOpen ? (
        <div
          id={mobileDrawerId}
          role="dialog"
          aria-modal="true"
          aria-label="Application navigation menu"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation menu"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-charcoal/30 backdrop-blur-[2px]"
          />

          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-border bg-warm-white shadow-elevated">
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <Link
                href="/"
                aria-label="ECOCRAFT home"
                onClick={onCloseMobile}
                className="group inline-flex items-center rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
              >
                <EcocraftLogo />
              </Link>

              <button
                ref={closeMobileButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={onCloseMobile}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-charcoal transition-colors hover:border-olive hover:bg-sage/45 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
              >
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
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-hidden px-3.5 py-5">
              <SidebarNavList
                items={items}
                pathname={pathname}
                collapsed={false}
                onItemSelect={onCloseMobile}
              />
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
