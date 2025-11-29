import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function AdminOrderManagement({ navigateTo }) {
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
          <div className="feature-icon-large">📦</div>
          <h1>Order Management</h1>
          <p>Monitor and manage all platform orders efficiently</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Complete Order Oversight</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>📋 Order Dashboard</h3>
              <p>View all orders in real-time. Filter by status, date, farmer, or buyer. Get a complete overview of platform activity.</p>
            </div>
            <div className="benefit-card">
              <h3>🔍 Order Details</h3>
              <p>Access detailed information about each order including products, quantities, prices, and delivery status.</p>
            </div>
            <div className="benefit-card">
              <h3>⚙️ Order Resolution</h3>
              <p>Handle disputes, cancellations, and refunds. Resolve issues between buyers and farmers quickly and fairly.</p>
            </div>
            <div className="benefit-card">
              <h3>📊 Order Analytics</h3>
              <p>Analyze order trends, popular products, peak ordering times, and revenue patterns to optimize platform operations.</p>
            </div>
          </div>

          <div className="order-stats">
            <h3>Order Statistics</h3>
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number">5,678</span>
                <span className="stat-label">Total Orders</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4,523</span>
                <span className="stat-label">Completed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">156</span>
                <span className="stat-label">Pending</span>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Manage Orders
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

