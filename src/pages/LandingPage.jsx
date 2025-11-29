import { useState } from 'react'
import '../styles/LandingPage.css'

export default function LandingPage({ navigateTo }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const features = [
    { icon: '🚜', title: 'For Farmers', description: 'Sell your agricultural products directly to buyers', page: 'farmerPage' },
    { icon: '🛒', title: 'For Buyers', description: 'Fresh produce at fair prices from local farmers', page: 'buyerPage' },
    { icon: '⚙️', title: 'For Admin', description: 'Manage platform, transactions, and users', page: 'adminPage' },
    { icon: '📊', title: 'Real-time Analytics', description: 'Track orders and market trends', page: 'analytics' }
  ]

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <nav className="navbar">
          <div className="logo">🌾 Agri-Connect</div>
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            ☰
          </button>
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#about">About</a></li>
            <li><button onClick={() => navigateTo('login')} className="login-btn">Login</button></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Agri-Connect</h1>
          <p>Connecting Farmers & Buyers - Fresh Produce, Fair Prices</p>
          <button className="cta-button" onClick={() => navigateTo('login')}>Get Started</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <h2>Why Choose Agri-Connect?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card"
              onClick={() => navigateTo(feature.page)}
              style={{ cursor: 'pointer' }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <button className="feature-btn">Learn More →</button>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Agri-Connect</h2>
        <p>
          Agri-Connect is a digital platform revolutionizing agricultural commerce. We bridge the gap between 
          farmers and consumers, ensuring fair prices, quality products, and transparency in every transaction. 
          Our platform empowers farmers with market access and provides buyers with fresh, authentic produce.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Agri-Connect. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Support</a>
        </div>
      </footer>
    </div>
  )
}
