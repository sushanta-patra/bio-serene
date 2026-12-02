 "use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const capabilities = [
  {
    title: "Facial skincare",
    description:
      "Build out a complete facial care range with cleansers, toners, targeted serums, moisturizers, and masks. Each product type can be considered as part of a cohesive collection for your brand.",
    image: "/images/bio-serene-skincare.png",
    imageAlt: "BioSerene facial skincare collection",
  },
  {
    title: "Haircare",
    description:
      "Explore everyday haircare essentials including shampoos, conditioners, scalp care, and styling products. Shape a collection around the routines and product formats your customers are looking for.",
    image: "/images/facial-treatment.jpg",
    imageAlt: "Haircare and personal care treatment",
  },
  {
    title: "Body care",
    description:
      "From body washes and exfoliating scrubs to lotions and daily essentials, consider a range of body care products that feels consistent across your product line.",
    image: "/images/amber-serum.jpg",
    imageAlt: "Body care and cosmetic products",
  },
  {
    title: "Wellness",
    description:
      "Explore wellness product concepts and example nutraceutical formats such as capsules and powders. Final formats and product availability should be confirmed with the BioSerene team.",
    image: "/images/site-background.png",
    imageAlt: "Wellness product development",
  },
  {
    title: "Research and development",
    description:
      "Bring your product concept, specifications, and brand goals into the development conversation. BioSerene’s team can help explore formulation options and guide early product decisions.",
    image: "/images/facial-treatment.jpg",
    imageAlt: "Product research and development",
  },
  {
    title: "Testing, packaging, and labeling",
    description:
      "Product and ingredient testing can help inform development and quality review. Packaging and labeling decisions are coordinated as part of the wider product journey.",
    image: "/images/amber-serum.jpg",
    imageAlt: "Testing and packaged finished product",
  },
];

export default function ScrollingCapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const items = itemRefs.current.filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveIndex(Number(visible[0].target.dataset.index));
        }
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const activeCapability = capabilities[activeIndex];

  return (
    <section
      className="scrolling-capabilities"
      id="products"
      aria-labelledby="capabilities-heading"
    >
      <div className="scrolling-capabilities-inner">
        <div className="capabilities-heading">
          <p className="eyebrow">Products and development</p>
          <h2 id="capabilities-heading">
            <span className="capabilities-title-line">From idea to</span>
            <span className="capabilities-title-line">
              finished product.
            </span>
          </h2>
          <p>
            Explore product options, formulation support, testing, and packaging
            in one connected development journey.
          </p>
        </div>

        <div className="capabilities-scroll-layout">
          <div className="capabilities-image-column">
            <figure className="capabilities-image-frame">
              {capabilities.map((capability, index) => (
                <Image
                  key={capability.title}
                  src={capability.image}
                  alt={index === activeIndex ? capability.imageAlt : ""}
                  fill
                  sizes="(max-width: 760px) 100vw, 36rem"
                  className={
                    index === activeIndex
                      ? "capabilities-image is-active"
                      : "capabilities-image"
                  }
                />
              ))}
              <figcaption>{activeCapability.title}</figcaption>
            </figure>
          </div>

          <div className="capabilities-list" aria-live="polite">
            {capabilities.map((capability, index) => (
              <article
                key={capability.title}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                data-index={index}
                className={
                  index === activeIndex
                    ? "capability-point is-active"
                    : "capability-point"
                }
              >
                <div className="capability-point-copy">
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
