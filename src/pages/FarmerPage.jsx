import '../styles/LandingPage.css'

export default function FarmerPage({ navigateTo }) {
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
          <h1>🚜 For Farmers</h1>
          <p>Connect directly with buyers and grow your business</p>
        </div>
      </section>

      <section className="features">
        <h2>Why Join as a Farmer?</h2>
        <div className="features-grid">
          <div 
            className="feature-card"
            onClick={() => navigateTo('farmerFairPricing')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">💰</div>
            <h3>Fair Pricing</h3>
            <p>Set your own prices and get paid directly</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('farmerMarketAccess')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">📈</div>
            <h3>Market Access</h3>
            <p>Reach more buyers without middlemen</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('farmerAnalytics')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">📊</div>
            <h3>Analytics</h3>
            <p>Track your sales and earnings in real-time</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('farmerEasyManagement')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">✅</div>
            <h3>Easy Management</h3>
            <p>Manage products and orders from one dashboard</p>
            <button className="feature-btn">Learn More →</button>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button className="cta-button" onClick={() => navigateTo('login')}>
            Get Started as Farmer
          </button>
        </div>
      </section>
    </div>
  )
}

