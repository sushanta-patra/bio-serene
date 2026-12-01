import Link from "next/link";
import HoloCard from "../HoloCard";
import TiltFrame from "../TiltFrame";
import WarpText from "../WarpText";

export default function HeroSection() {
  return (
    <section className="hero hero-with-image" id="hero">
      <div className="hero-copy">
        <p className="eyebrow">Retail / Wholesale / Private Label</p>
        <div className="hero-heading" role="heading" aria-level="1">
          <WarpText
            text="Innovative"
            color="#173c2b"
            fontSize="clamp(2.75rem, 7vw, 6rem)"
            fontWeight={800}
            fontFamily="inherit"
            letterSpacing="-0.075em"
            lineHeight={0.98}
          />
          <div className="hero-heading">
            <WarpText
              text="Wellness"
              color="#386b48"
              fontSize="clamp(3.5rem, 9vw, 7rem)"
              fontWeight={800}
              fontFamily="inherit"
              letterSpacing="-0.075em"
              lineHeight={0.98}
            />
            <WarpText
              text="Solutions"
              color="#62a805"
              fontSize="clamp(3.5rem, 9vw, 7rem)"
              fontWeight={800}
              fontFamily="inherit"
              letterSpacing="-0.075em"
              lineHeight={0.98}
            />
          </div>
        </div>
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
            width={400}
            aspectRatio={842 / 768}
            idle={false}
            shadow
          />
        </TiltFrame>
      </figure>
    </section>
  );
}
