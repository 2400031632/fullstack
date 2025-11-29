import { useState } from 'react'
import { loginUser } from '../utils/api'
import '../styles/LoginPage.css'

export default function LoginPage({ navigateTo, handleLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('buyer')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const validate = () => {
    const newErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) newErrors.email = 'Please enter a valid email address'
    if (!password || password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    
    setLoading(true)
    setApiError('')

    try {
      // Call the API
      const response = await loginUser(email, password)
      
      // Check if role matches
      if (response.user.role !== selectedRole) {
        setApiError(`Please login as ${response.user.role}`)
        setLoading(false)
        return
      }

      // Success - call the existing handleLogin function
      handleLogin(response.user.role, response.user)
    } catch (error) {
      // Handle error - fallback to demo mode if API fails
      console.warn('API login failed, using demo mode:', error.message)
      setApiError('API login failed. Using demo mode. Make sure server is running (npm run server)')
      
      // Fallback to demo mode
      setTimeout(() => {
        const user = {
          email,
          name: email.split('@')[0],
          id: Math.random().toString(36).substr(2, 9)
        }
        handleLogin(selectedRole, user)
      }, 1000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>🌾 Agri-Connect</h1>
          <p>Select your role to continue</p>
        </div>

        {/* Role Selection */}
        <div className="role-selection">
          <label className={`role-option ${selectedRole === 'buyer' ? 'active' : ''}`}>
            <input 
              type="radio" 
              value="buyer" 
              checked={selectedRole === 'buyer'}
              onChange={(e) => setSelectedRole(e.target.value)}
            />
            <span>🛒 Buyer</span>
          </label>
          <label className={`role-option ${selectedRole === 'farmer' ? 'active' : ''}`}>
            <input 
              type="radio" 
              value="farmer" 
              checked={selectedRole === 'farmer'}
              onChange={(e) => setSelectedRole(e.target.value)}
            />
            <span>🚜 Farmer</span>
          </label>
          <label className={`role-option ${selectedRole === 'admin' ? 'active' : ''}`}>
            <input 
              type="radio" 
              value="admin" 
              checked={selectedRole === 'admin'}
              onChange={(e) => setSelectedRole(e.target.value)}
            />
            <span>⚙️ Admin</span>
          </label>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({...prev, email: undefined})) }}
              required
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors(prev => ({...prev, password: undefined})) }}
              aria-invalid={errors.password ? 'true' : 'false'}
              required
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Logging in...' : `Login as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`}
          </button>
        </form>

        {apiError && (
          <div style={{ 
            padding: '0.75rem', 
            margin: '1rem 0', 
            background: '#fff3cd', 
            color: '#856404', 
            borderRadius: '5px',
            fontSize: '0.9rem'
          }}>
            {apiError}
          </div>
        )}

        <div className="demo-info">
          <div>
            <p style={{ marginBottom: '0.75rem' }}>📝 <strong>Demo Credentials</strong></p>
            <div style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>🛒 Buyer:</strong> john@buyer.com / password123
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>🚜 Farmer:</strong> raj@farmer.com / password123
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>⚙️ Admin:</strong> admin@agri.com / admin123
              </div>
              <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: '#666' }}>
                All passwords must be at least 8 characters. Or register a new account via the API.
              </div>
            </div>

            <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  setEmail('john@buyer.com')
                  setPassword('password123')
                  setSelectedRole('buyer')
                  setErrors({})
                  setTimeout(() => handleSubmit({ preventDefault: () => {} }), 150)
                }}
                className="back-btn"
              >
                Quick Login Buyer
              </button>

              <button
                onClick={() => {
                  setEmail('raj@farmer.com')
                  setPassword('password123')
                  setSelectedRole('farmer')
                  setErrors({})
                  setTimeout(() => handleSubmit({ preventDefault: () => {} }), 150)
                }}
                className="back-btn"
              >
                Quick Login Farmer
              </button>

              <button
                onClick={() => {
                  setEmail('admin@agri.com')
                  setPassword('admin123')
                  setSelectedRole('admin')
                  setErrors({})
                  setTimeout(() => handleSubmit({ preventDefault: () => {} }), 150)
                }}
                className="back-btn"
              >
                Quick Login Admin
              </button>
            </div>
          </div>
        </div>

        <button onClick={() => navigateTo('landing')} className="back-btn">← Back to Home</button>
      </div>
    </div>
  )
}
