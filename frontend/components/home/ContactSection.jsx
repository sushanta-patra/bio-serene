import SectionHeading from "./SectionHeading";

export default function ContactSection({ details }) {
  return (
    <section
      className="content-section content-section-muted contact-section"
      id="contact-details"
    >
      <SectionHeading
        eyebrow="We are here to help"
        title={
          <>
            <span className="contact-heading-line">Contact our</span>{" "}
            <span className="contact-heading-line heading-accent">team.</span>
          </>
        }
      />
      <div className="contact-grid">
        {details.map(({ number, title, lines, href }) => (
          <article className="contact-detail" key={number}>
            <h3>{title}</h3>
            <p>
              {href ? (
                <a href={href}>{lines.join(" ")}</a>
              ) : (
                lines.map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))
              )}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
