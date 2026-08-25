import BookingProvider from "@/components/booking/BookingProvider";
import About from "@/components/About";
import Cta from "@/components/Cta";
import Expertise from "@/components/Expertise";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Services from "@/components/Services";
import StructuredData from "@/components/StructuredData";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <BookingProvider>
      <StructuredData />
      <Header />
      {/* `tabIndex={-1}` : sans lui, Safari ignore le lien d'évitement et le
          focus ne se déplace pas sur le contenu. */}
      <main id="contenu" tabIndex={-1} className="scroll-anchor outline-none">
        <Hero />
        <Highlights />
        <About />
        <Expertise />
        <Services />
        <Testimonials />
        {/* Les questions fréquentes ont leur propre page : `/faq`, atteinte
            par « Besoin d'aide » dans le menu. Elles allongeaient l'accueil
            sans servir la majorité des visiteurs. */}
        <Cta />
      </main>
      <Footer />
    </BookingProvider>
  );
}
