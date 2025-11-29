import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function FarmerAnalytics({ navigateTo }) {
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
          <div className="feature-icon-large">📊</div>
          <h1>Analytics & Insights</h1>
          <p>Track your sales and earnings in real-time with comprehensive analytics</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Data-Driven Farming Business</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>📈 Sales Analytics</h3>
              <p>Track your sales performance over time. See which products sell best and when demand peaks.</p>
            </div>
            <div className="benefit-card">
              <h3>💰 Revenue Tracking</h3>
              <p>Monitor your earnings in real-time. View daily, weekly, and monthly revenue reports.</p>
            </div>
            <div className="benefit-card">
              <h3>📊 Market Trends</h3>
              <p>Understand market trends and price fluctuations. Make informed decisions about what to grow and when to sell.</p>
            </div>
            <div className="benefit-card">
              <h3>🎯 Performance Metrics</h3>
              <p>Analyze your business performance with key metrics like conversion rates, customer retention, and product popularity.</p>
            </div>
          </div>

          <div className="analytics-features">
            <h3>Available Analytics</h3>
            <ul className="features-list">
              <li>✅ Real-time sales dashboard</li>
              <li>✅ Revenue and profit analysis</li>
              <li>✅ Product performance reports</li>
              <li>✅ Customer behavior insights</li>
              <li>✅ Seasonal trend analysis</li>
              <li>✅ Export data for accounting</li>
            </ul>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              View Analytics Dashboard
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

