import Hero from "@/components/hero/Hero";
import ImpactMetrics from "@/components/sections/ImpactMetrics";
import FeaturedPrograms from "@/components/sections/FeaturedPrograms";
import Testimonials from "@/components/sections/Testimonials";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <ImpactMetrics />
      <FeaturedPrograms />
      <Testimonials />
      <CTASection />
    </>
  );
}
