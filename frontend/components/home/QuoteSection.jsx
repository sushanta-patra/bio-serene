import SectionHeading from "./SectionHeading";

export default function QuoteSection() {
  return (
    <section
      className="content-section content-section-soft quote-section"
      id="quote"
    >
      <div className="story-grid">
        <SectionHeading
          eyebrow="Request a quote"
          title={
            <>
              Tell us your <span className="heading-accent">idea.</span>
            </>
          }
        />
        <div className="story-copy">
          <p>
            Share a few details about your product, target category,
            formulation, packaging, or production needs. The team can help guide
            you through the next steps.
          </p>
          <a
            className="button button-primary"
            href="mailto:support@biosereneinc.com?subject=BioSerene%20Quote%20Request"
          >
            Email your quote request
          </a>
        </div>
      </div>
    </section>
  );
}
