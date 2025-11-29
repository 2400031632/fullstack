import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function BuyerFastDelivery({ navigateTo }) {
  return (
    <div className="feature-page">
      <header className="header">
        <nav className="navbar">
          <div className="logo">🌾 Agri-Connect</div>
          <ul className="nav-links">
            <li><button onClick={() => navigateTo('buyerPage')} className="back-link">← Back</button></li>
            <li><button onClick={() => navigateTo('login')} className="login-btn">Login</button></li>
          </ul>
        </nav>
      </header>

      <section className="feature-hero">
        <div className="feature-hero-content">
          <div className="feature-icon-large">🚚</div>
          <h1>Fast Delivery</h1>
          <p>Quick and reliable shipping - get your fresh produce delivered fast</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Reliable & Speedy Delivery</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>⚡ Express Delivery</h3>
              <p>Get your orders delivered within 24-48 hours. Fast shipping ensures your produce stays fresh.</p>
            </div>
            <div className="benefit-card">
              <h3>📍 Nationwide Coverage</h3>
              <p>We deliver to cities and towns across India. Check delivery availability in your area.</p>
            </div>
            <div className="benefit-card">
              <h3>📦 Safe Packaging</h3>
              <p>Products are carefully packaged to maintain freshness during transit. Special care for fragile items.</p>
            </div>
            <div className="benefit-card">
              <h3>📱 Real-time Tracking</h3>
              <p>Track your order in real-time. Get updates on your shipment status and estimated delivery time.</p>
            </div>
          </div>

          <div className="delivery-options">
            <h3>Delivery Options</h3>
            <div className="options-grid">
              <div className="option-card">
                <h4>Standard Delivery</h4>
                <p>3-5 business days</p>
                <span className="price">Free</span>
              </div>
              <div className="option-card featured">
                <h4>Express Delivery</h4>
                <p>1-2 business days</p>
                <span className="price">₹50</span>
              </div>
              <div className="option-card">
                <h4>Same Day</h4>
                <p>Available in select cities</p>
                <span className="price">₹100</span>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Place Your Order
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

