import HeroSection from "@/components/sections/HeroSection";
import PainSection from "@/components/sections/PainSection";
import ResultsSection from "@/components/sections/ResultsSection";
import InsideSection from "@/components/sections/InsideSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import DifferenceSection from "@/components/sections/DifferenceSection";
import ForWhomSection from "@/components/sections/ForWhomSection";
import OfferSection from "@/components/sections/OfferSection";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTASection from "@/components/sections/FinalCTASection";
import StickyMobileCTA from "@/components/shared/StickyMobileCTA";

export default function HomePage() {
  return (
    <main className="pb-20 lg:pb-0">
      <HeroSection />
      <PainSection />
      <ResultsSection />
      <InsideSection />
      <TestimonialsSection />
      <DifferenceSection />
      <ForWhomSection />
      <OfferSection />
      <FAQSection />
      <FinalCTASection />
      <StickyMobileCTA />
    </main>
  );
}
