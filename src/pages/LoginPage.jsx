import { useState } from 'react'
import '../styles/LoginPage.css'

export default function LoginPage({ navigateTo, handleLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('buyer')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && password) {
      const user = {
        email,
        name: email.split('@')[0],
        id: Math.random().toString(36).substr(2, 9)
      }
      handleLogin(selectedRole, user)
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
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">Login as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}</button>
        </form>

        <div className="demo-info">
          <p>📝 Demo: Use any email and password to login</p>
        </div>

        <button onClick={() => navigateTo('landing')} className="back-btn">← Back to Home</button>
      </div>
    </div>
  )
}
