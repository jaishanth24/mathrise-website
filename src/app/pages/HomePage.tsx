import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { ValueProposition } from "../components/ValueProposition";
import { SocialProof } from "../components/SocialProof";
import { CurriculumBrowse } from "../components/CurriculumBrowse";
import { About } from "../components/About";
import { Features } from "../components/Features";
import { Stats } from "../components/Stats";
import { HowItWorks } from "../components/HowItWorks";
import { Testimonials } from "../components/Testimonials";
import { CTA } from "../components/CTA";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <ValueProposition />
        <SocialProof />
        <CurriculumBrowse />
        <About />
        <Features />
        <Stats />
        <HowItWorks />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}