import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function BuyerFreshProduce({ navigateTo }) {
  return (
    <div className="feature-page">
      <header className="header">
        <nav className="navbar">
          <div className="logo">🌾 Agri-Connect</div>
          <ul className="nav-links">
            <li><button onClick={() => navigateTo('buyerPage')} className="back-link">← Back</button></li>
            <li><button onClick={() => navigateTo('login')} className="login-btn">Login</button></li>
          </ul>
        </nav>
      </header>

      <section className="feature-hero">
        <div className="feature-hero-content">
          <div className="feature-icon-large">🌱</div>
          <h1>Fresh Produce</h1>
          <p>Direct from farm to your table - guaranteed freshness and quality</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Farm-Fresh Quality Guaranteed</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>🚜 Direct from Farm</h3>
              <p>Buy directly from farmers, cutting out middlemen. Your produce comes straight from the source, ensuring maximum freshness.</p>
            </div>
            <div className="benefit-card">
              <h3>📅 Harvest Date</h3>
              <p>Every product shows its harvest date. Know exactly when your produce was picked, ensuring you get the freshest items.</p>
            </div>
            <div className="benefit-card">
              <h3>🌿 Organic Options</h3>
              <p>Choose from a wide variety of organic and naturally grown produce. Support sustainable farming practices.</p>
            </div>
            <div className="benefit-card">
              <h3>⚡ Fast Delivery</h3>
              <p>Quick delivery from farm to your doorstep. Minimize time between harvest and consumption for peak freshness.</p>
            </div>
          </div>

          <div className="quality-badge">
            <h3>Quality Standards</h3>
            <div className="standards-list">
              <div className="standard-item">✓ Freshly harvested</div>
              <div className="standard-item">✓ Quality inspected</div>
              <div className="standard-item">✓ Properly stored</div>
              <div className="standard-item">✓ Fast shipping</div>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Shop Fresh Produce
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

