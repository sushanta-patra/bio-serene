export default function AboutSection({ strengths }) {
  return (
    <section
      className="content-section content-section-muted about-section"
      id="about"
    >
      <div className="about-graphic">
        <div className="about-heading">
          <p className="eyebrow">About / The BioSerene difference</p>
          <h2>
            One team, start to <span>finish.</span>
          </h2>
        </div>

        <div className="about-summary">
          <p>
            US-based manufacturing for skincare, haircare, cosmetics, and
            wellness brands—from concept to production.
          </p>
          <span>Palm City, Florida</span>
        </div>

        <div className="strength-journey" aria-label="BioSerene strengths">
          <div className="journey-line" aria-hidden="true">
            <span />
          </div>
          {strengths.map(({ title, description }, index) => (
            <article className="strength-node" key={title}>
              <span className="strength-index">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
