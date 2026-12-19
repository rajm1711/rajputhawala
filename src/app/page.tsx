import Hero from "@/components/Hero";
import ServicesSection from "@/components/home/ServicesSection";
import SelectedWork from "@/components/home/SelectedWork";
import TechStackSection from "@/components/home/TechStackSection";
import ProcessSection from "@/components/home/ProcessSection";
import AboutSection from "@/components/home/AboutSection";
import FAQSection from "@/components/home/FAQSection";
import { ContactCTA } from "@/components/PortfolioUI";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <SelectedWork />
      <TechStackSection />
      <ProcessSection />
      <AboutSection />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
