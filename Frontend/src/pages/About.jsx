const About = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-kicker">About Flipkart Store</span>
          <h1>Your everyday store for more of what you love.</h1>
          <p>
            Flipkart Store brings together beauty, fragrances, groceries, furniture, and
            daily essentials in one place. We focus on useful products, clear prices, and
            a smooth shopping experience from browsing to checkout.
          </p>
        </div>
        <div className="about-hero-panel">
          <div>
            <strong>Fresh</strong>
            <span>Product picks</span>
          </div>
          <div>
            <strong>Easy</strong>
            <span>Shopping flow</span>
          </div>
          <div>
            <strong>Trusted</strong>
            <span>Order experience</span>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-section-title">
          <h2>What makes shopping better here</h2>
          <p>
            We keep the store simple: discover products quickly, compare prices easily,
            add items to your cart, and review your order without confusion.
          </p>
        </div>

        <div className="about-cards">
          <article className="about-card">
            <h3>Useful Categories</h3>
            <p>
              Shop across everyday categories like groceries, beauty, home, and lifestyle
              products without jumping between different stores.
            </p>
          </article>

          <article className="about-card">
            <h3>Clear Pricing</h3>
            <p>
              Product prices, quantities, delivery charges, tax, and order totals are shown
              clearly so you know what you are paying before checkout.
            </p>
          </article>

          <article className="about-card">
            <h3>Simple Checkout</h3>
            <p>
              Your cart keeps everything organized, whether you are buying one item or
              planning a larger order with multiple products.
            </p>
          </article>
        </div>
      </section>

      <section className="about-story">
        <div>
          <h2>Our promise</h2>
          <p>
            We want online shopping to feel practical, not complicated. Every product page,
            cart detail, and order summary is designed to help you make confident buying
            decisions with less effort.
          </p>
        </div>
        <ul>
          <li>Quality products for daily needs and special purchases</li>
          <li>Simple navigation across shop, cart, and product pages</li>
          <li>Transparent order summary with delivery and tax details</li>
          <li>A reliable shopping experience for returning customers</li>
        </ul>
      </section>
    </main>
  )
}

export default About
