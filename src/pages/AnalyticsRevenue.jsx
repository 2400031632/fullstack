import { useState, useEffect } from 'react'
import '../styles/RealTimeAnalytics.css'

export default function AnalyticsRevenue({ navigateTo }) {
  const [revenue, setRevenue] = useState({
    today: 1250,
    week: 8750,
    month: 45230,
    year: 542760,
    growth: 15.3
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setRevenue(prev => ({
        ...prev,
        today: prev.today + Math.floor(Math.random() * 100),
        week: prev.week + Math.floor(Math.random() * 200),
        growth: (prev.growth + (Math.random() * 0.5 - 0.25)).toFixed(1)
      }))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="analytics-page">
      <header className="analytics-header">
        <div className="header-left">
          <h1>💰 Revenue Analytics</h1>
          <p>Track revenue performance and financial trends</p>
        </div>
        <div className="header-right">
          <button onClick={() => navigateTo('analytics')} className="back-btn">
            ← Back to Analytics
          </button>
        </div>
      </header>

      <section className="analytics-stats">
        <h2>Revenue Overview</h2>
        <div className="stats-grid">
          <div className="stat-card" style={{ borderTopColor: '#4CAF50' }}>
            <div className="stat-icon" style={{ color: '#4CAF50' }}>💵</div>
            <div className="stat-info">
              <p className="stat-label">Revenue Today</p>
              <h3 className="stat-value">₹{revenue.today.toLocaleString()}</h3>
            </div>
            <span className="live-indicator">● LIVE</span>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#2196F3' }}>
            <div className="stat-icon" style={{ color: '#2196F3' }}>📊</div>
            <div className="stat-info">
              <p className="stat-label">This Week</p>
              <h3 className="stat-value">₹{revenue.week.toLocaleString()}</h3>
            </div>
            <span className="live-indicator">● LIVE</span>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#FF9800' }}>
            <div className="stat-icon" style={{ color: '#FF9800' }}>📅</div>
            <div className="stat-info">
              <p className="stat-label">This Month</p>
              <h3 className="stat-value">₹{revenue.month.toLocaleString()}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#9C27B0' }}>
            <div className="stat-icon" style={{ color: '#9C27B0' }}>📈</div>
            <div className="stat-info">
              <p className="stat-label">This Year</p>
              <h3 className="stat-value">₹{revenue.year.toLocaleString()}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#F44336' }}>
            <div className="stat-icon" style={{ color: '#F44336' }}>🚀</div>
            <div className="stat-info">
              <p className="stat-label">Growth Rate</p>
              <h3 className="stat-value">+{revenue.growth}%</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="recent-orders-section">
        <h2>Revenue by Category</h2>
        <div className="orders-container">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Revenue</th>
                <th>Orders</th>
                <th>Avg Order Value</th>
                <th>Share</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Grains</td>
                <td>₹18,500</td>
                <td>1,250</td>
                <td>₹14.80</td>
                <td>40.9%</td>
              </tr>
              <tr>
                <td>Vegetables</td>
                <td>₹15,200</td>
                <td>980</td>
                <td>₹15.51</td>
                <td>33.6%</td>
              </tr>
              <tr>
                <td>Fruits</td>
                <td>₹8,300</td>
                <td>450</td>
                <td>₹18.44</td>
                <td>18.3%</td>
              </tr>
              <tr>
                <td>Other</td>
                <td>₹3,230</td>
                <td>198</td>
                <td>₹16.31</td>
                <td>7.1%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

