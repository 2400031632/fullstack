import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function AdminAnalytics({ navigateTo }) {
  return (
    <div className="feature-page">
      <header className="header">
        <nav className="navbar">
          <div className="logo">🌾 Agri-Connect</div>
          <ul className="nav-links">
            <li><button onClick={() => navigateTo('adminPage')} className="back-link">← Back</button></li>
            <li><button onClick={() => navigateTo('login')} className="login-btn">Login</button></li>
          </ul>
        </nav>
      </header>

      <section className="feature-hero">
        <div className="feature-hero-content">
          <div className="feature-icon-large">📊</div>
          <h1>Admin Analytics</h1>
          <p>Track platform performance and trends with comprehensive analytics</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Data-Driven Platform Management</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>📈 Performance Metrics</h3>
              <p>Monitor key performance indicators including user growth, order volume, revenue, and platform engagement metrics.</p>
            </div>
            <div className="benefit-card">
              <h3>📊 Revenue Analytics</h3>
              <p>Track revenue trends, transaction volumes, and financial performance. Analyze revenue by product, region, and time period.</p>
            </div>
            <div className="benefit-card">
              <h3>👥 User Analytics</h3>
              <p>Understand user behavior, retention rates, and engagement patterns. Identify growth opportunities and areas for improvement.</p>
            </div>
            <div className="benefit-card">
              <h3>📉 Trend Analysis</h3>
              <p>Identify market trends, seasonal patterns, and emerging opportunities. Make strategic decisions based on data insights.</p>
            </div>
          </div>

          <div className="analytics-features">
            <h3>Available Reports</h3>
            <ul className="features-list">
              <li>✅ Real-time dashboard</li>
              <li>✅ Revenue reports</li>
              <li>✅ User growth analytics</li>
              <li>✅ Order statistics</li>
              <li>✅ Product performance</li>
              <li>✅ Export data for analysis</li>
            </ul>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('analytics')}>
              View Analytics Dashboard
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

