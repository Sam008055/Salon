import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { InfiniteMarquee } from "@/components/InfiniteMarquee";
import { ServicesSection } from "@/components/ServicesSection";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { HorizontalGallery } from "@/components/HorizontalGallery";
import { AboutSection } from "@/components/AboutSection";
import { TeamSection } from "@/components/TeamSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="w-full max-w-full overflow-x-clip bg-background">
      <Navbar />
      <HeroSection />
      <InfiniteMarquee />
      <ServicesSection />
      <BeforeAfterSlider />
      <HorizontalGallery />
      <AboutSection />
      <TeamSection />
      <TestimonialsSection />
      <BookingSection />
      <Footer />
    </main>
  );
}
