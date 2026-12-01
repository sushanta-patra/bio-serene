import Image from "next/image";
import SectionHeading from "./SectionHeading";

export default function ProductSection({ categories }) {
  return (
    <section className="content-section content-section-soft" id="products">
      <div className="product-showcase">
        <div>
          <SectionHeading
            eyebrow="Example product categories / demo content"
            title={
              <>
                Ideas for your next{" "}
                <span className="heading-accent">product line.</span>
              </>
            }
            description="Use these sample categories as a starting point. Product types and availability can be updated to match BioSerene’s confirmed capabilities."
          />
          <div className="product-category-grid">
            {categories.map(({ title, description }) => (
              <article className="product-category" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
        <figure className="product-image">
          <Image
            src="/images/amber-serum.jpg"
            alt="Amber glass cosmetic serum bottle displayed on a pedestal"
            fill
            sizes="(max-width: 760px) 100vw, 36rem"
          />
          <figcaption>Illustrative product image</figcaption>
        </figure>
      </div>
    </section>
  );
}
