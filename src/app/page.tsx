import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import TriageStrip from "@/components/TriageStrip";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Booking from "@/components/Booking";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import LocationFooter from "@/components/LocationFooter";
import MobileCallBar from "@/components/MobileCallBar";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-16 md:pb-0">
        <Hero />
        <TrustBar />
        <TriageStrip />
        <Services />
        <Gallery />
        <Booking />
        <About />
        <Reviews />
        <LocationFooter />
      </main>
      <MobileCallBar />
    </>
  );
}
