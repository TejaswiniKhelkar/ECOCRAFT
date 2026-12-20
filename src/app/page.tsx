import {
  CommunitySection,
  Footer,
  HeroSection,
  HowItWorksSection,
  MarketplaceSection,
  OfferingsSection,
} from "@/components/home";

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <OfferingsSection />
      <HowItWorksSection />
      <MarketplaceSection />
      <CommunitySection />
      <Footer />
    </div>
  );
}
