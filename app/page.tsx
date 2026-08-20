import Hero from "@/components/Hero";
import ShowcaseBanner from "@/components/ShowcaseBanner";
import ValueProps from "@/components/ValueProps";
import ServicesPreview from "@/components/ServicesPreview";
import IndustriesPreview from "@/components/IndustriesPreview";
import PortfolioPreview from "@/components/PortfolioPreview";
import HowItWorks from "@/components/HowItWorks";
import PricingPreview from "@/components/PricingPreview";
import RedesignSection from "@/components/RedesignSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ShowcaseBanner />
      <ValueProps />
      <ServicesPreview />
      <IndustriesPreview />
      <PortfolioPreview />
      <HowItWorks />
      <PricingPreview />
      <RedesignSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
