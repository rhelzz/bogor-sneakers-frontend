import ArrivalsSection from "./components/ArrivalsSection";
import BestSellersSection from "./components/BestSellersSection";
import CollectionSection from "./components/CollectionSection";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import GenderCollections from "./components/GenderCollections";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#06070b]">
      <Navbar />
      <HeroSection />
      <CollectionSection />
      <ArrivalsSection />
      <GenderCollections />
      <BestSellersSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}
