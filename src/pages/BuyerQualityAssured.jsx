import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function BuyerQualityAssured({ navigateTo }) {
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
          <div className="feature-icon-large">⭐</div>
          <h1>Quality Assured</h1>
          <p>Verified farmers and products - shop with confidence</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Trusted Quality Guarantee</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>✅ Verified Farmers</h3>
              <p>All farmers on our platform are verified. We check credentials, farm location, and quality standards before approval.</p>
            </div>
            <div className="benefit-card">
              <h3>🔍 Quality Inspection</h3>
              <p>Products undergo quality checks before listing. We ensure only the best produce reaches our customers.</p>
            </div>
            <div className="benefit-card">
              <h3>⭐ Customer Reviews</h3>
              <p>Read authentic reviews from other buyers. Make informed decisions based on real customer experiences.</p>
            </div>
            <div className="benefit-card">
              <h3>🛡️ Money-Back Guarantee</h3>
              <p>Not satisfied? We offer a money-back guarantee. Your satisfaction is our priority.</p>
            </div>
          </div>

          <div className="verification-process">
            <h3>Verification Process</h3>
            <div className="process-steps">
              <div className="step">
                <span className="step-number">1</span>
                <div className="step-content">
                  <h4>Farmer Registration</h4>
                  <p>Farmers submit documents and farm details</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">2</span>
                <div className="step-content">
                  <h4>Verification</h4>
                  <p>Our team verifies credentials and farm location</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">3</span>
                <div className="step-content">
                  <h4>Quality Check</h4>
                  <p>Sample products are tested for quality</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">4</span>
                <div className="step-content">
                  <h4>Approval</h4>
                  <p>Verified farmers can start selling on the platform</p>
                </div>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Shop with Confidence
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

