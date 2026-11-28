import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function ContactDetails() {
  return (
    <div className="portfolio" id="top">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
