import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Marquee } from "@/components/Marquee";
import { BrandStory, OurVision } from "@/components/BrandStory";
import { Pillars } from "@/components/Pillars";
import { WhyDailyGlow } from "@/components/WhyDailyGlow";
import { HowItWorks } from "@/components/HowItWorks";
import { ProductRange } from "@/components/ProductRange";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="w-full max-w-full overflow-x-hidden">
        <Hero />
        <TrustBar />
        <Marquee />
        <BrandStory />
        <ProductRange />
        <WhyDailyGlow />
        <OurVision />
        <HowItWorks />
        <Pillars />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
