import { useState, useEffect } from 'react'
import '../styles/RealTimeAnalytics.css'

export default function AnalyticsUsers({ navigateTo }) {
  const [userData, setUserData] = useState({
    total: 1250,
    farmers: 342,
    buyers: 908,
    active: 856,
    newToday: 12
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setUserData(prev => ({
        ...prev,
        active: prev.active + Math.floor(Math.random() * 3),
        newToday: prev.newToday + Math.floor(Math.random() * 2)
      }))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="analytics-page">
      <header className="analytics-header">
        <div className="header-left">
          <h1>👥 User Analytics</h1>
          <p>Track user growth and engagement metrics</p>
        </div>
        <div className="header-right">
          <button onClick={() => navigateTo('analytics')} className="back-btn">
            ← Back to Analytics
          </button>
        </div>
      </header>

      <section className="analytics-stats">
        <h2>User Statistics</h2>
        <div className="stats-grid">
          <div className="stat-card" style={{ borderTopColor: '#4CAF50' }}>
            <div className="stat-icon" style={{ color: '#4CAF50' }}>👥</div>
            <div className="stat-info">
              <p className="stat-label">Total Users</p>
              <h3 className="stat-value">{userData.total.toLocaleString()}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#2196F3' }}>
            <div className="stat-icon" style={{ color: '#2196F3' }}>🚜</div>
            <div className="stat-info">
              <p className="stat-label">Farmers</p>
              <h3 className="stat-value">{userData.farmers}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#FF9800' }}>
            <div className="stat-icon" style={{ color: '#FF9800' }}>🛒</div>
            <div className="stat-info">
              <p className="stat-label">Buyers</p>
              <h3 className="stat-value">{userData.buyers}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#9C27B0' }}>
            <div className="stat-icon" style={{ color: '#9C27B0' }}>🟢</div>
            <div className="stat-info">
              <p className="stat-label">Active Now</p>
              <h3 className="stat-value">{userData.active}</h3>
            </div>
            <span className="live-indicator">● LIVE</span>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#F44336' }}>
            <div className="stat-icon" style={{ color: '#F44336' }}>➕</div>
            <div className="stat-info">
              <p className="stat-label">New Today</p>
              <h3 className="stat-value">{userData.newToday}</h3>
            </div>
            <span className="live-indicator">● LIVE</span>
          </div>
        </div>
      </section>

      <section className="recent-orders-section">
        <h2>User Growth Trends</h2>
        <div className="orders-container">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Period</th>
                <th>New Users</th>
                <th>Growth Rate</th>
                <th>Active Users</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Last 7 Days</td>
                <td>84</td>
                <td><span className="trend-indicator up">↑ +7.2%</span></td>
                <td>856</td>
              </tr>
              <tr>
                <td>Last 30 Days</td>
                <td>312</td>
                <td><span className="trend-indicator up">↑ +33.2%</span></td>
                <td>1,198</td>
              </tr>
              <tr>
                <td>Last 90 Days</td>
                <td>890</td>
                <td><span className="trend-indicator up">↑ +247%</span></td>
                <td>1,250</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

