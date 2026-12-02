import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";

export default function ServicesSection({ services }) {
  return (
    <section
      className="content-section content-section-muted service-section"
      id="services"
    >
      <div className="service-intro" id="b2b">
        <SectionHeading
          eyebrow="Manufacturing services / B2B partnership"
          title={
            <>
              <span className="service-title-line">Support at</span>
              {" "}
              <span className="service-title-line">
                every <span className="heading-accent">stage.</span>
              </span>
            </>
          }
          description="From custom formulations to production and packaging, BioSerene helps brands develop skincare, haircare, and wellness products."
        />
      </div>
      <div className="card-grid service-card-panel">
        {services.map((service) => (
          <FeatureCard key={service.number} {...service} />
        ))}
      </div>
    </section>
  );
}
