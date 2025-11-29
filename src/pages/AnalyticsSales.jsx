import { useState, useEffect } from 'react'
import '../styles/RealTimeAnalytics.css'

export default function AnalyticsSales({ navigateTo }) {
  const [salesData, setSalesData] = useState({
    today: 1250,
    week: 8750,
    month: 45230,
    growth: 12.5
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setSalesData(prev => ({
        ...prev,
        today: prev.today + Math.floor(Math.random() * 50),
        growth: (prev.growth + (Math.random() * 2 - 1)).toFixed(1)
      }))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="analytics-page">
      <header className="analytics-header">
        <div className="header-left">
          <h1>📈 Sales Analytics</h1>
          <p>Track sales performance and revenue trends</p>
        </div>
        <div className="header-right">
          <button onClick={() => navigateTo('analytics')} className="back-btn">
            ← Back to Analytics
          </button>
        </div>
      </header>

      <section className="analytics-stats">
        <h2>Sales Overview</h2>
        <div className="stats-grid">
          <div className="stat-card" style={{ borderTopColor: '#4CAF50' }}>
            <div className="stat-icon" style={{ color: '#4CAF50' }}>💰</div>
            <div className="stat-info">
              <p className="stat-label">Sales Today</p>
              <h3 className="stat-value">₹{salesData.today.toLocaleString()}</h3>
            </div>
            <span className="live-indicator">● LIVE</span>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#2196F3' }}>
            <div className="stat-icon" style={{ color: '#2196F3' }}>📊</div>
            <div className="stat-info">
              <p className="stat-label">This Week</p>
              <h3 className="stat-value">₹{salesData.week.toLocaleString()}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#FF9800' }}>
            <div className="stat-icon" style={{ color: '#FF9800' }}>📅</div>
            <div className="stat-info">
              <p className="stat-label">This Month</p>
              <h3 className="stat-value">₹{salesData.month.toLocaleString()}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderTopColor: '#9C27B0' }}>
            <div className="stat-icon" style={{ color: '#9C27B0' }}>📈</div>
            <div className="stat-info">
              <p className="stat-label">Growth Rate</p>
              <h3 className="stat-value">+{salesData.growth}%</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="recent-orders-section">
        <h2>Top Selling Products</h2>
        <div className="orders-container">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Units Sold</th>
                <th>Revenue</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Wheat</td>
                <td>1,250 kg</td>
                <td>₹3,125</td>
                <td><span className="trend-indicator up">↑ +15%</span></td>
              </tr>
              <tr>
                <td>Rice</td>
                <td>980 kg</td>
                <td>₹2,940</td>
                <td><span className="trend-indicator up">↑ +8%</span></td>
              </tr>
              <tr>
                <td>Tomatoes</td>
                <td>750 kg</td>
                <td>₹2,100</td>
                <td><span className="trend-indicator up">↑ +22%</span></td>
              </tr>
              <tr>
                <td>Corn</td>
                <td>620 kg</td>
                <td>₹930</td>
                <td><span className="trend-indicator down">↓ -5%</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

