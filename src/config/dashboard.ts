import type { BadgeVariant } from "@/components/ui";
import type { AppNavIconKey } from "@/config/navigation";

export interface DashboardQuickAction {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: AppNavIconKey;
  badgeLabel: string;
  badgeVariant: BadgeVariant;
  featured?: boolean;
}

export interface WorkspaceStepLink {
  step: string;
  title: string;
  description: string;
  href: string;
  actionLabel: string;
}

export const DASHBOARD_QUICK_ACTIONS: readonly DashboardQuickAction[] = [
  {
    id: "ai-workspace",
    title: "AI Workspace",
    description:
      "Enter your dedicated workspace interface for material identification and guided reuse inspiration.",
    href: "/ai-workspace",
    ctaLabel: "Open AI Workspace",
    icon: "ai-workspace",
    badgeLabel: "Workspace",
    badgeVariant: "champagne",
    featured: true,
  },
  {
    id: "reuse-studio",
    title: "Reuse Studio",
    description:
      "Browse calm, beginner-friendly DIY projects for jars, textiles, paper, and household offcuts.",
    href: "/reuse-studio",
    ctaLabel: "Browse projects",
    icon: "reuse-studio",
    badgeLabel: "Craft",
    badgeVariant: "sage",
  },
  {
    id: "recycling",
    title: "Recycling Guide",
    description:
      "Review clear rinsing, sorting, and preparation guidance for local recycling streams.",
    href: "/recycling",
    ctaLabel: "Check guidelines",
    icon: "recycling",
    badgeLabel: "Sorting",
    badgeVariant: "neutral",
  },
  {
    id: "collection",
    title: "Saved Collection",
    description:
      "Organize your saved reuse guides, material notes, and favorite handmade pieces.",
    href: "/collection",
    ctaLabel: "View collection",
    icon: "collection",
    badgeLabel: "Personal",
    badgeVariant: "neutral",
  },
] as const;

export const WORKSPACE_GUIDE_STEPS: readonly WorkspaceStepLink[] = [
  {
    step: "01",
    title: "Launch the AI Workspace interface",
    description:
      "Open the dedicated AI Workspace layout to prepare items for future material identification.",
    href: "/ai-workspace",
    actionLabel: "Go to AI Workspace",
  },
  {
    step: "02",
    title: "Explore Reuse Studio ideas",
    description:
      "Discover approachable craft techniques tailored to common glass, cotton, and paper materials.",
    href: "/reuse-studio",
    actionLabel: "Open Reuse Studio",
  },
  {
    step: "03",
    title: "Connect in Community & Marketplace",
    description:
      "See handmade upcycled goods or exchange practical tips with fellow ECOCRAFT members.",
    href: "/community",
    actionLabel: "Visit Community",
  },
] as const;
