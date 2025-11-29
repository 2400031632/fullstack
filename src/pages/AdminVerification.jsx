import '../styles/LandingPage.css'
import '../styles/FeaturePage.css'

export default function AdminVerification({ navigateTo }) {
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
          <div className="feature-icon-large">✅</div>
          <h1>Verification System</h1>
          <p>Verify farmers and approve listings to maintain quality standards</p>
        </div>
      </section>

      <section className="feature-content">
        <div className="content-container">
          <h2>Quality Assurance Through Verification</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>🔍 Farmer Verification</h3>
              <p>Verify farmer credentials, farm location, and business registration. Ensure only legitimate farmers join the platform.</p>
            </div>
            <div className="benefit-card">
              <h3>📋 Document Review</h3>
              <p>Review and validate farmer documents including ID proof, land ownership, and farming certifications.</p>
            </div>
            <div className="benefit-card">
              <h3>🌾 Product Approval</h3>
              <p>Approve product listings after quality checks. Ensure products meet platform standards before going live.</p>
            </div>
            <div className="benefit-card">
              <h3>🔄 Ongoing Monitoring</h3>
              <p>Continuously monitor verified farmers and products. Maintain quality standards through regular audits.</p>
            </div>
          </div>

          <div className="verification-process">
            <h3>Verification Workflow</h3>
            <div className="process-steps">
              <div className="step">
                <span className="step-number">1</span>
                <div className="step-content">
                  <h4>Application Review</h4>
                  <p>Review farmer registration application</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">2</span>
                <div className="step-content">
                  <h4>Document Verification</h4>
                  <p>Verify submitted documents and credentials</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">3</span>
                <div className="step-content">
                  <h4>Quality Check</h4>
                  <p>Inspect sample products for quality</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">4</span>
                <div className="step-content">
                  <h4>Approval</h4>
                  <p>Approve or reject based on findings</p>
                </div>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <button className="cta-button" onClick={() => navigateTo('login')}>
              Access Verification Panel
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

