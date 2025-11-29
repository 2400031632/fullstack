import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function FarmerFairPricing({ navigateTo }) {
  return (
    <div className="feature-page">
      <header className="header">
        <nav className="navbar">
          <div className="logo">🌾 Agri-Connect</div>
          <ul className="nav-links">
            <li><button onClick={() => navigateTo('farmerPage')} className="back-link">← Back</button></li>
            <li><button onClick={() => navigateTo('login')} className="login-btn">Login</button></li>
          </ul>
        </nav>
      </header>

      <section className="feature-hero">
        <div className="feature-hero-content">
          <div className="feature-icon-large">💰</div>
          <h1>Fair Pricing</h1>
          <p>Set your own prices and get paid directly - no middlemen, maximum profit</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>How Fair Pricing Works</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>💰 Set Your Prices</h3>
              <p>You have complete control over your product pricing. Set competitive rates based on market conditions and your production costs.</p>
            </div>
            <div className="benefit-card">
              <h3>💵 Direct Payments</h3>
              <p>Receive payments directly from buyers. No intermediaries taking a cut of your profits. Get paid faster and more reliably.</p>
            </div>
            <div className="benefit-card">
              <h3>📊 Market Insights</h3>
              <p>Access real-time market data to help you price your products competitively while maximizing your profit margins.</p>
            </div>
            <div className="benefit-card">
              <h3>🔒 Transparent Pricing</h3>
              <p>Build trust with buyers through transparent pricing. Show your costs and justify your prices to build long-term relationships.</p>
            </div>
          </div>

          <div className="pricing-example">
            <h3>Pricing Example</h3>
            <div className="example-box">
              <p><strong>Traditional Method:</strong> Sell at ₹20/kg → Middleman takes ₹5 → You get ₹15/kg</p>
              <p><strong>With Agri-Connect:</strong> Sell at ₹20/kg → You get ₹20/kg (100% profit)</p>
              <p className="highlight">Save ₹5 per kg - that's 33% more profit!</p>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Start Selling Today
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

