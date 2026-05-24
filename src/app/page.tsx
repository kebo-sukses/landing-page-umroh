import Hero from "@/components/sections/hero";
import Features from "@/components/sections/features";
import Packages from "@/components/sections/packages";
import Itinerary from "@/components/sections/itinerary";
import Testimonials from "@/components/sections/testimonials";
import FAQ from "@/components/sections/faq";
import BottomCTA from "@/components/sections/bottom-cta";

export default function Home() {
  return (
    <main className="font-sans">
      <Hero />
      <Features />
      <Packages />
      <Itinerary />
      <Testimonials />
      <FAQ />
      <BottomCTA />
    </main>
  );
}
