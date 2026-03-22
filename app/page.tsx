import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { AdamShowcase } from "@/components/home/AdamShowcase";
import { HowItWorks } from "@/components/home/HowItWorks";
import { IndustryFocus } from "@/components/home/IndustryFocus";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <AdamShowcase />
      <HowItWorks />
      <IndustryFocus />
      <CTASection />
    </main>
  );
}
