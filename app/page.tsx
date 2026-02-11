import { Navbar } from "@/app/components/Navbar";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { Services } from "@/app/components/Services";
import { Industries } from "@/app/components/Industries";
import { WhyChooseUs } from "@/app/components/WhyChooseUs";
import { Approach } from "@/app/components/Approach";
import { Contact } from "@/app/components/Contact";
import { Footer } from "@/app/components/Footer";
import { WhatsAppButton } from "@/app/components/WhatsAppButton";
import { ScrollProgress } from "@/app/components/ui/ScrollProgress";

export default function HomePage() {
  return (
    <div className="bg-organic">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Industries />
        <WhyChooseUs />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

