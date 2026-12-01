export default function TickerSection({ items }) {
  return (
    <section
      className="ticker"
      aria-label="BioSerene product and manufacturing categories"
    >
      <p className="sr-only">
        Skincare, haircare, nutraceuticals, private label, and contract
        manufacturing.
      </p>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="ticker-group" key={group}>
            {items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
