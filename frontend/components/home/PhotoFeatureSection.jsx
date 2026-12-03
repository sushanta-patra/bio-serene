import Image from "next/image";

export default function PhotoFeatureSection() {
  return (
    <section className="photo-feature">
      <figure className="photo-feature-image">
        <Image
          src="/images/facial-treatment.jpg"
          alt="A facial skincare treatment in progress"
          fill
          loading="eager"
          sizes="(max-width: 760px) 100vw, 36rem"
        />
      </figure>
      <div className="photo-feature-copy">
        <p className="eyebrow">From concept to product</p>
        <h2>
          <span className="editorial-title-line">Formulated</span>
          <span className="editorial-title-line">with <span className="heading-accent">care.</span></span>
        </h2>
      </div>
    </section>
  );
}
