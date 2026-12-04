
import Navbar from "@/Components/Navbar";
import Hero from "@/Components/Hero";
import Services from "@/Components/Services";
import Contact from "@/Components/Contact";
import Portfolio from "@/Components/Portfolio";
import Footer from "@/Components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  );
}
