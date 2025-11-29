import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function FarmerMarketAccess({ navigateTo }) {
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
          <div className="feature-icon-large">📈</div>
          <h1>Market Access</h1>
          <p>Reach more buyers without middlemen - expand your customer base nationwide</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Expand Your Market Reach</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>🌐 Nationwide Reach</h3>
              <p>Connect with buyers across the country. No geographical limitations - sell to customers anywhere in India.</p>
            </div>
            <div className="benefit-card">
              <h3>👥 Large Buyer Network</h3>
              <p>Access thousands of verified buyers actively looking for fresh agricultural products. Grow your customer base exponentially.</p>
            </div>
            <div className="benefit-card">
              <h3>🚫 No Middlemen</h3>
              <p>Cut out intermediaries and connect directly with end consumers. Build direct relationships and repeat business.</p>
            </div>
            <div className="benefit-card">
              <h3>📱 Digital Platform</h3>
              <p>Manage your business from anywhere using our mobile-friendly platform. List products, manage orders, all from your phone.</p>
            </div>
          </div>

          <div className="stats-section">
            <h3>Platform Statistics</h3>
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number">1,250+</span>
                <span className="stat-label">Active Buyers</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">342</span>
                <span className="stat-label">Active Farmers</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5,678</span>
                <span className="stat-label">Total Orders</span>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Join the Network
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

