import AboutSection from "../components/home/AboutSection";
import ClosingSection from "../components/home/ClosingSection";
import ContactSection from "../components/home/ContactSection";
import HeroSection from "../components/home/HeroSection";
import PhotoFeatureSection from "../components/home/PhotoFeatureSection";
import ProcessSection from "../components/home/ProcessSection";
import ProductSection from "../components/home/ProductSection";
import QuoteSection from "../components/home/QuoteSection";
import ServicesSection from "../components/home/ServicesSection";
import TickerSection from "../components/home/TickerSection";
import {
  capabilities,
  contactDetails,
  productCategories,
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
      <ProductSection categories={productCategories} />
      <ProcessSection capabilities={capabilities} />
      <AboutSection strengths={strengths} />
      <QuoteSection />
      <ContactSection details={contactDetails} />
      <ClosingSection />
    </main>
  );
}
