import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Services } from "@/components/sections/Services";
import { Methodology } from "@/components/sections/Methodology";
import { Clients } from "@/components/sections/Clients";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { PageTransition } from "@/components/ui/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <Navigation />
      
      <main className="relative">
        {/* Hero Section */}
        <Hero />

        {/* Philosophy Section - "Principles of Care" */}
        <Philosophy />

        {/* Services Section - Bento Grid */}
        <Services />

        {/* Methodology Section - Interactive Timeline */}
        <Methodology />

        {/* Clients Section */}
        <Clients />

        {/* About Section */}
        <About />

        {/* Contact Section */}
        <Contact />
      </main>

      <Footer />
    </PageTransition>
  );
}
