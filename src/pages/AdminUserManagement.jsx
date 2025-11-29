import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function AdminUserManagement({ navigateTo }) {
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
          <div className="feature-icon-large">👥</div>
          <h1>User Management</h1>
          <p>Manage farmers, buyers, and platform users efficiently</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Comprehensive User Administration</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>👨‍🌾 Farmer Management</h3>
              <p>View, verify, and manage all farmer accounts. Approve registrations, verify credentials, and monitor farmer activity.</p>
            </div>
            <div className="benefit-card">
              <h3>🛒 Buyer Management</h3>
              <p>Manage buyer accounts, view purchase history, and handle customer support requests. Track buyer behavior and preferences.</p>
            </div>
            <div className="benefit-card">
              <h3>🔐 Account Security</h3>
              <p>Monitor account security, handle password resets, and manage account permissions. Ensure platform security and compliance.</p>
            </div>
            <div className="benefit-card">
              <h3>📊 User Analytics</h3>
              <p>Analyze user growth, activity patterns, and engagement metrics. Make data-driven decisions to improve user experience.</p>
            </div>
          </div>

          <div className="management-features">
            <h3>Management Capabilities</h3>
            <div className="features-grid-small">
              <div className="feature-item">✓ User registration approval</div>
              <div className="feature-item">✓ Account verification</div>
              <div className="feature-item">✓ Role management</div>
              <div className="feature-item">✓ Activity monitoring</div>
              <div className="feature-item">✓ Suspension/ban accounts</div>
              <div className="feature-item">✓ Bulk user operations</div>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Access Admin Panel
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

