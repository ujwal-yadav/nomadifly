import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import SearchBar from "@/components/home/SearchBar";
import TrustBar from "@/components/home/TrustBar";
import UpcomingTrips from "@/components/home/UpcomingTrips";
import TravelStyles from "@/components/home/TravelStyles";
import DestinationHighlight from "@/components/home/DestinationHighlight";
import WhyTravelWithUs from "@/components/home/WhyTravelWithUs";
import FounderAndTestimonials from "@/components/home/FounderAndTestimonials";
import FAQSection from "@/components/home/FAQSection";
import FooterCTA from "@/components/home/FooterCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main className="scroll-reveal-section">
        <HeroSection />
        <SearchBar />
        <TrustBar />
        <UpcomingTrips />
        <TravelStyles />
        <DestinationHighlight />
        <WhyTravelWithUs />
        <FounderAndTestimonials />
        <FAQSection />
      </main>
      <FooterCTA />
    </>
  );
}
