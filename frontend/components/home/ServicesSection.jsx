import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";

export default function ServicesSection({ services }) {
  return (
    <section className="content-section content-section-muted" id="services">
      <div id="b2b">
        <SectionHeading
          eyebrow="Manufacturing services / B2B partnership"
          title={
            <>
              Support at every <span className="heading-accent">stage.</span>
            </>
          }
          description="From custom formulations to production and packaging, BioSerene helps brands develop skincare, haircare, and wellness products."
        />
      </div>
      <div className="card-grid">
        {services.map((service) => (
          <FeatureCard key={service.number} {...service} />
        ))}
      </div>
    </section>
  );
}
