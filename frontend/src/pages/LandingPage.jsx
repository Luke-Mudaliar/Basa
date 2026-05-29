import Header from "@/components/basa/Header";
import Hero from "@/components/basa/Hero";
import About from "@/components/basa/About";
import Facilities from "@/components/basa/Facilities";
import WhoFor from "@/components/basa/WhoFor";
import Gallery from "@/components/basa/Gallery";
import Programs from "@/components/basa/Programs";
import BookingForm from "@/components/basa/BookingForm";
import Contact from "@/components/basa/Contact";
import Footer from "@/components/basa/Footer";

export default function LandingPage() {
  return (
    <main data-testid="basa-landing-page" className="bg-basa-bg text-basa-text">
      <Header />
      <Hero />
      <About />
      <Facilities />
      <WhoFor />
      <Programs />
      <Gallery />
      <BookingForm />
      <Contact />
      <Footer />
    </main>
  );
}
