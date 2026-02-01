import { HeroSection } from "@/components/hero-section";
import { HistorySection } from "@/components/history-section";
import { VisionMissionSection } from "@/components/vision-mission-section";
import { FeaturesSection } from "@/components/features-section";
import { ProductsSection } from "@/components/products-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { CTASection } from "@/components/cta-section";
import { FooterSection } from "@/components/footer-section";
import { ContactSection } from "@/components/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <HistorySection />
      <VisionMissionSection />
      <FeaturesSection />
      <ProductsSection />
      <ContactSection />
      <TestimonialsSection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
