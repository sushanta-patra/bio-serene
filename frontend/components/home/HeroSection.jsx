import Link from "next/link";
import HoloCard from "../HoloCard";
import TiltFrame from "../TiltFrame";

export default function HeroSection() {
  return (
    <section className="hero hero-with-image" id="hero">
      <p className="eyebrow">Retail / Wholesale / Private Label</p>
      <h1 className="hero-heading">
        <span>Innovative</span>
        <span className="hero-heading-accent">Wellness Solutions</span>
      </h1>
      <figure className="hero-visual">
        <TiltFrame className="hero-card-position">
          <HoloCard
            image="/images/bio-serene-skincare.png"
            alt="Bio Serene botanical skincare collection"
            preset="gold"
            foilColor="#A8B5A0"
            intensity={0.35}
            scale={1}
            edgeSparkle={0.25}
            frame={2}
            glare={0.25}
            tiltMax={9}
            hoverScale={1.03}
            radius={18}
            width={280}
            aspectRatio={842 / 768}
            idle={false}
            shadow
          />
        </TiltFrame>
        <span className="hero-sticker hero-sticker-energy" aria-hidden="true">
          <strong>100%</strong>
          <span>
            Idea
            <br />
            energy
          </span>
        </span>
        <span className="hero-sticker hero-sticker-private" aria-hidden="true">
          <strong>Made to be yours.</strong>
          <span>Private label</span>
        </span>
        <span className="hero-lab-prompt" aria-hidden="true">
          Move your cursor / play with the lab
        </span>
      </figure>
      <div className="hero-copy">
        <p className="hero-description">
          BioSerene supports brands with cosmetic and wellness product
          development, custom formulation, and contract manufacturing.
        </p>
        <p className="hero-categories">
          Skincare / Haircare / Nutraceuticals
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/#quote">
            Request a quote
          </Link>
          <Link className="button button-secondary" href="/#services">
            Explore manufacturing
          </Link>
        </div>
      </div>
    </section>
  );
}
