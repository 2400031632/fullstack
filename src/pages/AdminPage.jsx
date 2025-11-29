import '../styles/LandingPage.css'

export default function AdminPage({ navigateTo }) {
  return (
    <div className="landing-page">
      <header className="header">
        <nav className="navbar">
          <div className="logo">🌾 Agri-Connect</div>
          <ul className="nav-links">
            <li><button onClick={() => navigateTo('landing')} className="back-link">← Back</button></li>
            <li><button onClick={() => navigateTo('login')} className="login-btn">Login</button></li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>⚙️ For Administrators</h1>
          <p>Manage platform, transactions, and users efficiently</p>
        </div>
      </section>

      <section className="features">
        <h2>Admin Features</h2>
        <div className="features-grid">
          <div 
            className="feature-card"
            onClick={() => navigateTo('adminUserManagement')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">👥</div>
            <h3>User Management</h3>
            <p>Manage farmers, buyers, and platform users</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('adminOrderManagement')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">📦</div>
            <h3>Order Management</h3>
            <p>Monitor and manage all platform orders</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('adminVerification')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">✅</div>
            <h3>Verification</h3>
            <p>Verify farmers and approve listings</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('adminAnalytics')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">📊</div>
            <h3>Analytics</h3>
            <p>Track platform performance and trends</p>
            <button className="feature-btn">Learn More →</button>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button className="cta-button" onClick={() => navigateTo('login')}>
            Admin Login
          </button>
        </div>
      </section>
    </div>
  )
}

