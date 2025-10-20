import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ValueProps } from "@/components/ValueProps";
import { HowItWorks } from "@/components/HowItWorks";
import { CredibilityStrip } from "@/components/CredibilityStrip";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <ValueProps />
      <HowItWorks />
      <CredibilityStrip />
      <FAQ />
      <Footer />
    </main>
  );
}
