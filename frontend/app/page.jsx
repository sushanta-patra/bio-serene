import AboutSection from "../components/home/AboutSection";
import ClosingSection from "../components/home/ClosingSection";
import HeroSection from "../components/home/HeroSection";
import PhotoFeatureSection from "../components/home/PhotoFeatureSection";
import ScrollingCapabilitiesSection from "../components/home/ScrollingCapabilitiesSection";
import ServicesSection from "../components/home/ServicesSection";
import TickerSection from "../components/home/TickerSection";
import {
  services,
  strengths,
  tickerItems,
} from "../components/home/content";

export default function HomePage() {
  return (
    <main className="page">
      <div className="glow" aria-hidden="true" />
      <HeroSection />
      <TickerSection items={tickerItems} />
      <PhotoFeatureSection />
      <ServicesSection services={services} />
      <ScrollingCapabilitiesSection />
      <AboutSection strengths={strengths} />
      <ClosingSection />
    </main>
  );
}
