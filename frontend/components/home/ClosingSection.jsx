import Link from "next/link";

export default function ClosingSection() {
  return (
    <section className="closing-section">
      <p className="eyebrow">Your manufacturing partner</p>
      <h2>Let’s make your next product.</h2>
      <p>
        Talk with our team about your product, formulation, packaging, and
        manufacturing needs.
      </p>
      <Link className="button button-primary" href="/#quote">
        Start a quote request
      </Link>
    </section>
  );
}
