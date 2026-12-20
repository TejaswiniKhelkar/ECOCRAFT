export interface OfferingItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface MarketplaceCreation {
  id: string;
  title: string;
  maker: string;
  material: string;
  price: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface FooterLinkGroup {
  heading: string;
  links: readonly { label: string; href: string }[];
}

export interface SocialPlaceholder {
  label: string;
  href: string;
}

export const OFFERINGS: readonly OfferingItem[] = [
  {
    id: "waste-identification",
    eyebrow: "01 · Identify",
    title: "Waste Identification",
    description:
      "Quickly understand what everyday containers, textiles, and packaging are made of before deciding what comes next.",
    ctaLabel: "Identify waste",
    href: "/identify-waste",
  },
  {
    id: "creative-reuse",
    eyebrow: "02 · Upcycle",
    title: "Creative Reuse",
    description:
      "Explore calm, step-by-step DIY guides that turn glass jars, scrap wood, and linen offcuts into practical objects.",
    ctaLabel: "Open Reuse Studio",
    href: "/reuse-studio",
  },
  {
    id: "recycling-guidance",
    eyebrow: "03 · Sort",
    title: "Recycling Guidance",
    description:
      "Follow clear, beginner-friendly rinsing, sorting, and drop-off practices so recyclable materials stay clean and usable.",
    ctaLabel: "View recycling guide",
    href: "/recycling",
  },
] as const;

export const HOW_IT_WORKS_STEPS: readonly HowItWorksStep[] = [
  {
    step: "01",
    title: "Identify your item",
    description:
      "Check the material of an everyday item—glass, natural fiber, paper, or metal—in plain, jargon-free language.",
  },
  {
    step: "02",
    title: "Choose reuse or recycle",
    description:
      "Pick a beginner upcycling project from Reuse Studio or follow straightforward preparation steps for local recycling.",
  },
  {
    step: "03",
    title: "Share and discover craft",
    description:
      "Browse sustainable handmade creations in the Marketplace or exchange practical ideas with fellow makers in the Community.",
  },
] as const;

export const MARKETPLACE_CREATIONS: readonly MarketplaceCreation[] = [
  {
    id: "cut-glass-bud-vase",
    title: "Upcycled Olive Bud Vase",
    maker: "Studio Alder",
    material: "Reclaimed Glass",
    price: "$24",
    description:
      "Hand-cut and flame-smoothed from salvaged olive glass bottles, finished for single botanical stems.",
    imageSrc: "/images/market-glass-vase.jpg",
    imageAlt:
      "Hand-cut upcycled olive green glass bud vase holding a eucalyptus stem on warm linen",
    href: "/marketplace",
  },
  {
    id: "woven-cotton-tote",
    title: "Sage-Trim Market Tote",
    maker: "Loom & Reed",
    material: "Reclaimed Cotton",
    price: "$38",
    description:
      "Sewn from rescued textile-mill canvas offcuts with plant-dyed sage webbing handles and reinforced seams.",
    imageSrc: "/images/market-woven-tote.jpg",
    imageAlt:
      "Handmade upcycled natural cotton canvas tote bag with sage green woven straps on warm stone",
    href: "/marketplace",
  },
  {
    id: "botanical-rag-journal",
    title: "Botanical Cotton Journal",
    maker: "Press & Leaf",
    material: "Recycled Cotton Paper",
    price: "$28",
    description:
      "Bound by hand using post-consumer cotton rag sheets, linen thread, and a solid brass page marker.",
    imageSrc: "/images/market-paper-journal.jpg",
    imageAlt:
      "Handmade recycled cotton-rag paper journal with sage cloth spine and brass clip on travertine stone",
    href: "/marketplace",
  },
] as const;

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    heading: "Platform",
    links: [
      { label: "Home", href: "/" },
      { label: "Identify Waste", href: "/identify-waste" },
      { label: "Reuse Studio", href: "/reuse-studio" },
    ],
  },
  {
    heading: "Ecosystem",
    links: [
      { label: "Recycling", href: "/recycling" },
      { label: "Marketplace", href: "/marketplace" },
      { label: "Community", href: "/community" },
    ],
  },
] as const;

export const FOOTER_SOCIAL_PLACEHOLDERS: readonly SocialPlaceholder[] = [
  { label: "Instagram", href: "#social-instagram" },
  { label: "Pinterest", href: "#social-pinterest" },
  { label: "YouTube", href: "#social-youtube" },
] as const;
