import { useState, useEffect } from 'react'
import '../styles/RealTimeAnalytics.css'

export default function AnalyticsMarketTrends({ navigateTo }) {
  const [trends, setTrends] = useState([
    { product: 'Wheat', price: 2.5, change: '+5%', trend: 'up', volume: 1250 },
    { product: 'Rice', price: 3.2, change: '+2%', trend: 'up', volume: 980 },
    { product: 'Corn', price: 1.5, change: '-3%', trend: 'down', volume: 620 },
    { product: 'Tomatoes', price: 2.8, change: '+8%', trend: 'up', volume: 750 },
    { product: 'Potatoes', price: 1.2, change: '+1%', trend: 'up', volume: 890 },
    { product: 'Onions', price: 2.0, change: '-2%', trend: 'down', volume: 540 }
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setTrends(prev => prev.map(trend => ({
        ...trend,
        price: (trend.price + (Math.random() * 0.2 - 0.1)).toFixed(1),
        change: `${trend.trend === 'up' ? '+' : ''}${(parseFloat(trend.change) + (Math.random() * 0.5 - 0.25)).toFixed(1)}%`
      })))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="analytics-page">
      <header className="analytics-header">
        <div className="header-left">
          <h1>📊 Market Trends</h1>
          <p>Real-time market prices and trends</p>
        </div>
        <div className="header-right">
          <button onClick={() => navigateTo('analytics')} className="back-btn">
            ← Back to Analytics
          </button>
        </div>
      </header>

      <section className="market-trends-section">
        <h2>Live Market Prices</h2>
        <div className="trends-grid">
          {trends.map((trend, index) => (
            <div key={index} className="trend-card">
              <div className="trend-header">
                <h3>{trend.product}</h3>
                <span className={`trend-indicator ${trend.trend}`}>
                  {trend.trend === 'up' ? '↑' : '↓'} {trend.change}
                </span>
              </div>
              <p className="trend-price">₹{trend.price}/kg</p>
              <p className="trend-volume">Volume: {trend.volume} kg</p>
            </div>
          ))}
        </div>
      </section>

      <section className="recent-orders-section">
        <h2>Price History (Last 7 Days)</h2>
        <div className="orders-container">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Day 1</th>
                <th>Day 3</th>
                <th>Day 5</th>
                <th>Day 7 (Today)</th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Wheat</td>
                <td>₹2.3</td>
                <td>₹2.4</td>
                <td>₹2.45</td>
                <td>₹2.5</td>
                <td><span className="trend-indicator up">↑ +8.7%</span></td>
              </tr>
              <tr>
                <td>Rice</td>
                <td>₹3.1</td>
                <td>₹3.15</td>
                <td>₹3.18</td>
                <td>₹3.2</td>
                <td><span className="trend-indicator up">↑ +3.2%</span></td>
              </tr>
              <tr>
                <td>Tomatoes</td>
                <td>₹2.5</td>
                <td>₹2.6</td>
                <td>₹2.7</td>
                <td>₹2.8</td>
                <td><span className="trend-indicator up">↑ +12%</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

