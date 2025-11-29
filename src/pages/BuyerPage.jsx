import '../styles/LandingPage.css'

export default function BuyerPage({ navigateTo }) {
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
          <h1>🛒 For Buyers</h1>
          <p>Fresh produce at fair prices from local farmers</p>
        </div>
      </section>

      <section className="features">
        <h2>Why Shop with Us?</h2>
        <div className="features-grid">
          <div 
            className="feature-card"
            onClick={() => navigateTo('buyerFreshProduce')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">🌱</div>
            <h3>Fresh Produce</h3>
            <p>Direct from farm to your table</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('buyerFairPrices')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">💵</div>
            <h3>Fair Prices</h3>
            <p>No middlemen, better prices</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('buyerFastDelivery')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Quick and reliable shipping</p>
            <button className="feature-btn">Learn More →</button>
          </div>
          <div 
            className="feature-card"
            onClick={() => navigateTo('buyerQualityAssured')}
            style={{ cursor: 'pointer' }}
          >
            <div className="feature-icon">⭐</div>
            <h3>Quality Assured</h3>
            <p>Verified farmers and products</p>
            <button className="feature-btn">Learn More →</button>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button className="cta-button" onClick={() => navigateTo('login')}>
            Start Shopping
          </button>
        </div>
      </section>
    </div>
  )
}

