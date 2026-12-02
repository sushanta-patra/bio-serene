export default function ClosingSection() {
  return (
    <section className="closing-section contact-closing" id="contact-details">
      <div className="contact-closing-copy">
        <p className="eyebrow">We are here to help</p>
        <h2>Let’s make your next product.</h2>
        <p className="contact-closing-description">
          Talk with our team about your product, formulation, packaging, and
          manufacturing needs.
        </p>
        <div className="contact-closing-details">
          <a href="mailto:support@biosereneinc.com">
            support@biosereneinc.com
          </a>
          <a href="tel:+17729077900">+1 (772) 907-7900</a>
          <span>Monday-Friday: 9am-5pm EST</span>
        </div>
      </div>

      <form
        className="contact-closing-form"
        action="mailto:support@biosereneinc.com"
        method="post"
        encType="text/plain"
      >
        <h3>Tell us about your big idea.</h3>
        <div className="form-row">
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Brand
            <input type="text" name="brand" placeholder="Your brand name" />
          </label>
        </div>
        <label>
          Email
          <input type="email" name="email" placeholder="you@brand.com" />
        </label>
        <label>
          What are you making?
          <select name="category" defaultValue="">
            <option value="" disabled>Select a category</option>
            <option>Skincare</option>
            <option>Haircare</option>
            <option>Wellness</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Your idea
          <textarea
            name="message"
            rows="4"
            placeholder="Tell us about your product, quantity, or goals..."
          />
        </label>
        <button className="button button-primary" type="submit">
          Prepare my project brief
        </button>
      </form>
    </section>
  );
}
