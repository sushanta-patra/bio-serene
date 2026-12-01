import SectionHeading from "./SectionHeading";

export default function ProcessSection({ capabilities }) {
  return (
    <section className="content-section" id="ingredients">
      <SectionHeading
        eyebrow="Ingredients to finished product"
        title={
          <>
            From idea to{" "}
            <span className="heading-accent">finished product.</span>
          </>
        }
        description="Product requirements guide ingredient selection, formulation, testing, and packaging decisions throughout development."
      />
      <div className="process-flow">
        {capabilities.map(({ title, description }) => (
          <article className="process-flow-item" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
