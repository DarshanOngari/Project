import Map from '../components/Map'

const Contact = () => {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span className="about-kicker">Contact Us</span>
        <h1>Need help with your order?</h1>
        <p>
          We are here to help with product questions, delivery updates, cart issues,
          returns, and general shopping support.
        </p>
      </section>

      <section className="contact-grid">
        <div className="contact-info">
          <article className="contact-card">
            <h3>Customer Support</h3>
            <p>Get help with orders, payments, delivery, and returns.</p>
            <strong>support@flipkartstore.com</strong>
          </article>

          <article className="contact-card">
            <h3>Call Us</h3>
            <p>Available Monday to Saturday, 9:00 AM to 7:00 PM.</p>
            <strong>+91 98765 43210</strong>
          </article>

          <article className="contact-card">
            <h3>Store Location</h3>
            <p>Visit us for product support and shopping assistance.</p>
            <strong>Palladium, Ahmedabad</strong>
          </article>
        </div>

        <form className="contact-form">
          <h2>Send a message</h2>
          <div className="contact-field">
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="Your name" />
          </div>

          <div className="contact-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" />
          </div>

          <div className="contact-field">
            <label htmlFor="subject">Subject</label>
            <input id="subject" type="text" placeholder="Order help, return, product question..." />
          </div>

          <div className="contact-field">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Tell us how we can help" />
          </div>

          <button type="button" className="button contact-submit">Submit Message</button>
        </form>
      </section>

      <section className="contact-map-section">
        <div className="contact-map-title">
          <h2>Find us</h2>
          <p>Our support location is easy to reach for in-person assistance.</p>
        </div>
        <Map />
      </section>
    </main>
  )
}

export default Contact
