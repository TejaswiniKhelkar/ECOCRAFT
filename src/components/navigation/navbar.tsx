import { Suspense } from "react";
import { PRIMARY_NAV_ITEMS, type NavItem } from "@/config/navigation";
import { NavbarClient } from "./navbar-client";
import { NavbarView } from "./navbar-view";

export interface NavbarProps {
  items?: readonly NavItem[];
  className?: string;
}

/**
 * Reusable responsive ECOCRAFT top navigation bar with a Suspense boundary
 * so active route resolution remains compatible with Next.js Cache Components.
 */
export function Navbar({
  items = PRIMARY_NAV_ITEMS,
  className,
}: NavbarProps) {
  return (
    <Suspense
      fallback={
        <NavbarView
          items={items}
          pathname={null}
          isMobileMenuOpen={false}
          mobileMenuId="ecocraft-mobile-nav"
          className={className}
        />
      }
    >
      <NavbarClient items={items} className={className} />
    </Suspense>
  );
}
