import Image from "next/image";

export default function FeatureCard({
  number,
  title,
  description,
  tag,
  image,
  imageAlt,
}) {
  return (
    <article className="feature-card">
      {image && (
        <div className="card-visual">
          <Image
            src={image}
            alt={imageAlt || title}
            fill
            sizes="(max-width: 760px) 100vw, 24rem"
          />
          <div className="card-overlay">
            {/* {number && <span className="card-number">{number}</span>} */}
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </div>
      )}
      {tag && <span className="card-tag">{tag}</span>}
    </article>
  );
}
