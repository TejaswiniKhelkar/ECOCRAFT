export interface NavItem {
  label: string;
  href: string;
}

export type AppNavIconKey =
  | "dashboard"
  | "ai-workspace"
  | "reuse-studio"
  | "recycling"
  | "collection"
  | "marketplace"
  | "community";

export interface AppNavItem extends NavItem {
  icon: AppNavIconKey;
  group: "workspace" | "ecosystem";
}

/**
 * Primary marketing navigation routes for the ECOCRAFT application.
 */
export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Identify Waste", href: "/identify-waste" },
  { label: "Reuse Studio", href: "/reuse-studio" },
  { label: "Recycling", href: "/recycling" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Community", href: "/community" },
] as const;

/**
 * Application sidebar navigation items for the ECOCRAFT web workspace.
 */
export const APP_NAV_ITEMS: readonly AppNavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
    group: "workspace",
  },
  {
    label: "AI Workspace",
    href: "/ai-workspace",
    icon: "ai-workspace",
    group: "workspace",
  },
  {
    label: "Reuse Studio",
    href: "/reuse-studio",
    icon: "reuse-studio",
    group: "workspace",
  },
  {
    label: "Recycling",
    href: "/recycling",
    icon: "recycling",
    group: "workspace",
  },
  {
    label: "Collection",
    href: "/collection",
    icon: "collection",
    group: "workspace",
  },
  {
    label: "Marketplace",
    href: "/marketplace",
    icon: "marketplace",
    group: "ecosystem",
  },
  {
    label: "Community",
    href: "/community",
    icon: "community",
    group: "ecosystem",
  },
] as const;
