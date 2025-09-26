import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ScienceSection } from "@/components/ScienceSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { DeclineSection } from "@/components/DeclineSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <ScienceSection />
        <BenefitsSection />
        <DeclineSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;