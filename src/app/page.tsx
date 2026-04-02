import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { StatsLogosSection } from "@/components/StatsLogosSection";
import { ProcessSection } from "@/components/ProcessSection";
import { FooterSection } from "@/components/FooterSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SelectedWorkSection />
        <StatsLogosSection />
        <ProcessSection />
        <FooterSection />
      </main>
    </>
  );
}
