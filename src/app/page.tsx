import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import CaraPenyajian from "@/components/CaraPenyajian";
import KenapaPelangganSuka from "@/components/KenapaPelangganSuka";
import AreaJualan from "@/components/AreaJualan";
import Testimoni from "@/components/Testimoni";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <CaraPenyajian />
        <KenapaPelangganSuka />
        <AreaJualan />
        <Testimoni />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
