import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HotAuctionSection } from "@/components/sections/HotAuctionSection";
import { ArtistsSection } from "@/components/sections/ArtistsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TradingActivitySection } from "@/components/sections/TradingActivitySection";
import { NFTInfoSection } from "@/components/sections/NFTInfoSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Index() {
  return (
    <div className="min-h-screen bg-nft-accent">
      <Navigation />
      <main>
        <HeroSection />
        <HotAuctionSection />
        <ArtistsSection />
        <GallerySection />
        <TradingActivitySection />
        <NFTInfoSection />
        <HowItWorksSection />
        <NewsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
