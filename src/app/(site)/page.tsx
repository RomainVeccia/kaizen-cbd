export const revalidate = 0;

import HeroSection from "@/components/site/HeroSection";
import ProduitsSection from "@/components/site/ProduitsSection";
import PhilosophieSection from "@/components/site/PhilosophieSection";
import AvisSection from "@/components/site/AvisSection";
import ContactSection from "@/components/site/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProduitsSection />
      <PhilosophieSection />
      <AvisSection />
      <ContactSection />
    </>
  );
}
