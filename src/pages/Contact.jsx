function Contact() {
  return (
    <main className="page">
      <section className="section contact-layout">
        <div>
          <p className="eyebrow">Contact Us</p>
          <h1>Let us help you find the right house.</h1>
          <p className="muted">
            Send us your preferred location, dates, and budget. We will guide you to the
            best available home.
          </p>
          <div className="contact-list">
            <p><span className="material-symbols-outlined">call</span>+254 746 462 293</p>
            <p><span className="material-symbols-outlined">mail</span>aquavista@shoreline.test</p>
            <p><span className="material-symbols-outlined">location_on</span>Mombasa, Kenya</p>
          </div>
        </div>
        <form className="contact-form">
          <input placeholder="Your name" type="text" />
          <input placeholder="Email address" type="email" />
          <textarea placeholder="Message" rows="6" />
          <button className="button" type="button">Send Message</button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
