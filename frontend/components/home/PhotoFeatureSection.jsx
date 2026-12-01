import Image from "next/image";

export default function PhotoFeatureSection() {
  return (
    <section className="photo-feature">
      <Image
        src="/images/facial-treatment.jpg"
        alt="A facial skincare treatment in progress"
        fill
        sizes="(max-width: 760px) 100vw, 76rem"
      />
      <div className="photo-feature-copy">
        <p className="eyebrow">From concept to product</p>
        <h2>Formulated with care.</h2>
      </div>
    </section>
  );
}
