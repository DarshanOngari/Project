import React from 'react'

const Footer = () => {
  return (
    <>
      <section className='footer-section'>
        <div className='footer-container'>
          <div className='footer-grid'>
            {/* Brand Section */}
            <div className='footer-brand'>
              <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg" alt="Flipkart" className='footer-logo' />
              <p className='footer-description'>Your one-stop destination for quality products and seamless shopping experience.</p>
              <div className='footer-social'>
                <a href="#" className='social-icon'>f</a>
                <a href="#" className='social-icon'>𝕏</a>
                <a href="#" className='social-icon'>📷</a>
                <a href="#" className='social-icon'>▶</a>
              </div>
            </div>

            {/* Shop Column */}
            <div className='footer-widget'>
              <h4 className='footer-title'>Shop</h4>
              <ul className='footer-links'>
                <li><a href="#">New Arrivals</a></li>
                <li><a href="#">Bestsellers</a></li>
                <li><a href="#">Women's Clothing</a></li>
                <li><a href="#">Men's Clothing</a></li>
                <li><a href="#">Accessories</a></li>
                <li><a href="#">Sale</a></li>
              </ul>
            </div>

            {/* Support Column */}
            <div className='footer-widget'>
              <h4 className='footer-title'>Support</h4>
              <ul className='footer-links'>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Order Status</a></li>
                <li><a href="#">Shipping Info</a></li>
                <li><a href="#">Returns & Exchanges</a></li>
                <li><a href="#">Size Guide</a></li>
                <li><a href="#">Contact Us</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div className='footer-widget'>
              <h4 className='footer-title'>Company</h4>
              <ul className='footer-links'>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Responsibility</a></li>
                <li><a href="#">Investors</a></li>
              </ul>
            </div>

            {/* Legal Column */}
            <div className='footer-widget'>
              <h4 className='footer-title'>Legal</h4>
              <ul className='footer-links'>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Cookie Policy</a></li>
                <li><a href="#">Accessibility</a></li>
                <li><a href="#">Sitemap</a></li>
                <li><a href="#">Report Abuse</a></li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className='footer-bottom'>
            <div className='footer-copyright'>
              <p>&copy; 2026 Flipkart. All rights reserved.</p>
            </div>
            <div className='footer-payment'>
              <span className='payment-label'>We Accept:</span>
              <div className='payment-icons'>
                <span>💳</span>
                <span>🏦</span>
                <span>📱</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Footer
