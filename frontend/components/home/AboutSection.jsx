import SectionHeading from "./SectionHeading";

export default function AboutSection({ strengths }) {
  return (
    <section className="content-section content-section-muted" id="about">
      <div className="story-grid">
        <SectionHeading
          eyebrow="About BioSerene"
          title={
            <>
              One team, start to <span className="heading-accent">finish.</span>
            </>
          }
        />
        <div className="story-copy">
          <p>
            BioSerene is a US-based contract manufacturer supporting skincare,
            haircare, cosmetics, and wellness brands from concept through
            production.
          </p>
          <p>
            Product development can involve many moving parts. BioSerene brings
            formulation, research and development, packaging, and manufacturing
            support together to help keep your project moving.
          </p>
          <p>
            Based in Palm City, Florida, the team works with brands on tailored
            programs for skincare, haircare, cosmetics, and nutraceutical
            products.
          </p>
        </div>
      </div>
      <div className="about-strengths-heading">
        <SectionHeading
          eyebrow="The BioSerene difference"
          title={
            <>
              Built for <span className="heading-accent">brand growth.</span>
            </>
          }
        />
      </div>
      <div className="strength-list">
        {strengths.map(({ title, description }) => (
          <article className="strength-item" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
