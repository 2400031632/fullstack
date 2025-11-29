import { useState, useEffect } from 'react'
import '../styles/RealTimeAnalytics.css'

export default function RealTimeAnalytics({ userData, handleLogout, navigateTo }) {
  const [analytics, setAnalytics] = useState({
    totalOrders: 5678,
    totalRevenue: 45230,
    activeUsers: 1250,
    activeFarmers: 342,
    ordersToday: 45,
    revenueToday: 1250
  })

  const [recentOrders, setRecentOrders] = useState([
    { id: 1001, product: 'Wheat', buyer: 'User1', farmer: 'Raj Kumar', amount: '₹120', time: '2 mins ago' },
    { id: 1002, product: 'Rice', buyer: 'User2', farmer: 'Priya Singh', amount: '₹85', time: '5 mins ago' },
    { id: 1003, product: 'Corn', buyer: 'User3', farmer: 'Amit Patel', amount: '₹150', time: '8 mins ago' },
    { id: 1004, product: 'Tomatoes', buyer: 'User4', farmer: 'Raj Kumar', amount: '₹200', time: '12 mins ago' }
  ])

  const [marketTrends, setMarketTrends] = useState([
    { product: 'Wheat', price: 2.5, change: '+5%', trend: 'up' },
    { product: 'Rice', price: 3.2, change: '+2%', trend: 'up' },
    { product: 'Corn', price: 1.5, change: '-3%', trend: 'down' },
    { product: 'Tomatoes', price: 2.8, change: '+8%', trend: 'up' }
  ])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAnalytics(prev => ({
        ...prev,
        ordersToday: prev.ordersToday + Math.floor(Math.random() * 3),
        revenueToday: prev.revenueToday + Math.floor(Math.random() * 100)
      }))
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const stats = [
    { label: 'Total Orders', value: analytics.totalOrders.toLocaleString(), icon: '📦', color: '#4CAF50' },
    { label: 'Total Revenue', value: `₹${analytics.totalRevenue.toLocaleString()}`, icon: '💰', color: '#2196F3' },
    { label: 'Active Users', value: analytics.activeUsers.toLocaleString(), icon: '👥', color: '#FF9800' },
    { label: 'Active Farmers', value: analytics.activeFarmers.toLocaleString(), icon: '🚜', color: '#9C27B0' },
    { label: 'Orders Today', value: analytics.ordersToday, icon: '📊', color: '#F44336' },
    { label: 'Revenue Today', value: `₹${analytics.revenueToday}`, icon: '💵', color: '#00BCD4' }
  ]

  return (
    <div className="analytics-page">
      {/* Header */}
      <header className="analytics-header">
        <div className="header-left">
          <h1>📊 Real-Time Analytics</h1>
          <p>Live platform insights and market trends</p>
        </div>
        <div className="header-right">
          {userData && (
            <span className="user-info">Welcome, {userData.name}</span>
          )}
          <button onClick={() => navigateTo('landing')} className="back-btn">
            ← Back to Home
          </button>
          {userData && (
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          )}
        </div>
      </header>

      {/* Real-time Stats Grid */}
      <section className="analytics-stats">
        <h2>Platform Statistics</h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card" style={{ borderTopColor: stat.color }}>
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <p className="stat-label">{stat.label}</p>
                <h3 className="stat-value">{stat.value}</h3>
              </div>
              {index < 2 && <span className="live-indicator">● LIVE</span>}
            </div>
          ))}
        </div>
      </section>

      {/* Recent Orders */}
      <section className="recent-orders-section">
        <h2>Recent Orders (Live)</h2>
        <div className="orders-container">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Product</th>
                <th>Buyer</th>
                <th>Farmer</th>
                <th>Amount</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.product}</td>
                  <td>{order.buyer}</td>
                  <td>{order.farmer}</td>
                  <td>{order.amount}</td>
                  <td><span className="time-badge">{order.time}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Market Trends */}
      <section className="market-trends-section">
        <h2>Market Trends</h2>
        <div className="trends-grid">
          {marketTrends.map((trend, index) => (
            <div key={index} className="trend-card">
              <div className="trend-header">
                <h3>{trend.product}</h3>
                <span className={`trend-indicator ${trend.trend}`}>
                  {trend.trend === 'up' ? '↑' : '↓'} {trend.change}
                </span>
              </div>
              <p className="trend-price">₹{trend.price}/kg</p>
            </div>
          ))}
        </div>
      </section>

      {/* Analytics Sub-pages Navigation */}
      <section className="recent-orders-section">
        <h2>Detailed Analytics</h2>
        <div className="analytics-nav-grid">
          <div 
            className="analytics-nav-card"
            onClick={() => navigateTo('analyticsSales')}
            style={{ cursor: 'pointer' }}
          >
            <div className="analytics-nav-icon">📈</div>
            <h3>Sales Analytics</h3>
            <p>Track sales performance and revenue</p>
          </div>
          <div 
            className="analytics-nav-card"
            onClick={() => navigateTo('analyticsMarketTrends')}
            style={{ cursor: 'pointer' }}
          >
            <div className="analytics-nav-icon">📊</div>
            <h3>Market Trends</h3>
            <p>Real-time market prices and trends</p>
          </div>
          <div 
            className="analytics-nav-card"
            onClick={() => navigateTo('analyticsUsers')}
            style={{ cursor: 'pointer' }}
          >
            <div className="analytics-nav-icon">👥</div>
            <h3>User Analytics</h3>
            <p>Track user growth and engagement</p>
          </div>
          <div 
            className="analytics-nav-card"
            onClick={() => navigateTo('analyticsRevenue')}
            style={{ cursor: 'pointer' }}
          >
            <div className="analytics-nav-icon">💰</div>
            <h3>Revenue Analytics</h3>
            <p>Financial performance and trends</p>
          </div>
        </div>
      </section>
    </div>
  )
}

