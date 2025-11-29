import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function BuyerFairPrices({ navigateTo }) {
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
          <div className="feature-icon-large">💵</div>
          <h1>Fair Prices</h1>
          <p>No middlemen, better prices - save money while supporting farmers</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Transparent & Competitive Pricing</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>💰 Lower Prices</h3>
              <p>Buy directly from farmers and save up to 30% compared to traditional retail stores. No middleman markups.</p>
            </div>
            <div className="benefit-card">
              <h3>📊 Price Comparison</h3>
              <p>Compare prices from multiple farmers. Find the best deals and choose the farmer that offers the best value.</p>
            </div>
            <div className="benefit-card">
              <h3>🎯 Fair Trade</h3>
              <p>Support fair trade practices. Your money goes directly to farmers, ensuring they get fair compensation for their work.</p>
            </div>
            <div className="benefit-card">
              <h3>💳 Transparent Pricing</h3>
              <p>See exactly what you're paying for. No hidden fees, no surprise charges - just honest, upfront pricing.</p>
            </div>
          </div>

          <div className="pricing-comparison">
            <h3>Price Comparison</h3>
            <div className="comparison-box">
              <div className="comparison-item">
                <strong>Traditional Store:</strong>
                <span>₹30/kg (includes middleman markup)</span>
              </div>
              <div className="comparison-item highlight">
                <strong>Agri-Connect:</strong>
                <span>₹20/kg (direct from farmer)</span>
              </div>
              <p className="savings">Save ₹10 per kg - that's 33% cheaper!</p>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Start Saving Today
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

