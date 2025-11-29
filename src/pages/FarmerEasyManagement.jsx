import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function FarmerEasyManagement({ navigateTo }) {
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
          <div className="feature-icon-large">✅</div>
          <h1>Easy Management</h1>
          <p>Manage products and orders from one simple dashboard</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Streamlined Business Management</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>📦 Product Management</h3>
              <p>Easily add, edit, and manage your product listings. Update prices, quantities, and availability in seconds.</p>
            </div>
            <div className="benefit-card">
              <h3>🛒 Order Management</h3>
              <p>View and manage all your orders from one place. Update order status, track shipments, and communicate with buyers.</p>
            </div>
            <div className="benefit-card">
              <h3>💬 Communication</h3>
              <p>Built-in messaging system to communicate directly with buyers. Answer questions and build relationships.</p>
            </div>
            <div className="benefit-card">
              <h3>📱 Mobile Friendly</h3>
              <p>Manage your business on the go. Our mobile-optimized interface works perfectly on smartphones and tablets.</p>
            </div>
          </div>

          <div className="management-features">
            <h3>Dashboard Features</h3>
            <div className="features-grid-small">
              <div className="feature-item">✓ Quick product listing</div>
              <div className="feature-item">✓ Inventory tracking</div>
              <div className="feature-item">✓ Order notifications</div>
              <div className="feature-item">✓ Payment tracking</div>
              <div className="feature-item">✓ Customer reviews</div>
              <div className="feature-item">✓ Performance reports</div>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Access Dashboard
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

