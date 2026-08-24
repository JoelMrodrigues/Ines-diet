import About from "@/components/About";
import ContactFooter from "@/components/ContactFooter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Pricing from "@/components/Pricing";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Highlights />
        <About />
        <Services />
        <Pricing />
        <Testimonials />
        <ContactFooter />
      </main>
    </>
  );
}
