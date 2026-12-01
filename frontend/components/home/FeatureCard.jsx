export default function FeatureCard({ title, description, tag }) {
  return (
    <article className="feature-card">
      <h3>{title}</h3>
      <p>{description}</p>
      {tag && <span className="card-tag">{tag}</span>}
    </article>
  );
}
