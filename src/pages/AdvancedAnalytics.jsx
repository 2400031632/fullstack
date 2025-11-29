import React, { useState, useEffect } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import '../styles/AdvancedAnalytics.css'

export default function AdvancedAnalytics({ userRole }) {
  const [timeRange, setTimeRange] = useState('month')
  const [analytics, setAnalytics] = useState({})

  useEffect(() => {
    // Generate realistic mock data based on time range
    const generateData = () => {
      if (timeRange === 'week') {
        return {
          sales: [
            { day: 'Mon', revenue: 12000, orders: 45 },
            { day: 'Tue', revenue: 15000, orders: 52 },
            { day: 'Wed', revenue: 10000, orders: 38 },
            { day: 'Thu', revenue: 18000, orders: 61 },
            { day: 'Fri', revenue: 22000, orders: 74 },
            { day: 'Sat', revenue: 25000, orders: 89 },
            { day: 'Sun', revenue: 20000, orders: 71 }
          ]
        }
      } else if (timeRange === 'month') {
        return {
          sales: [
            { day: 'Week 1', revenue: 65000, orders: 210 },
            { day: 'Week 2', revenue: 72000, orders: 245 },
            { day: 'Week 3', revenue: 68000, orders: 230 },
            { day: 'Week 4', revenue: 85000, orders: 295 }
          ]
        }
      } else {
        return {
          sales: [
            { month: 'Jan', revenue: 280000, orders: 945 },
            { month: 'Feb', revenue: 305000, orders: 1020 },
            { month: 'Mar', revenue: 290000, orders: 980 },
            { month: 'Apr', revenue: 340000, orders: 1150 },
            { month: 'May', revenue: 365000, orders: 1230 },
            { month: 'Jun', revenue: 390000, orders: 1310 }
          ]
        }
      }
    }
    setAnalytics(generateData())
  }, [timeRange])

  const categoryData = [
    { name: 'Fresh Vegetables', value: 35, color: '#22c55e' },
    { name: 'Fruits', value: 25, color: '#f97316' },
    { name: 'Grains', value: 20, color: '#eab308' },
    { name: 'Dairy', value: 12, color: '#a855f7' },
    { name: 'Others', value: 8, color: '#06b6d4' }
  ]

  const userStats = [
    { label: 'Total Users', value: '12,450', change: '+12%', icon: '👥' },
    { label: 'Active Orders', value: '2,341', change: '+8%', icon: '📦' },
    { label: 'Revenue', value: '₹23.5L', change: '+15%', icon: '💰' },
    { label: 'Satisfaction', value: '4.8★', change: '+2%', icon: '⭐' }
  ]

  return (
    <div className="advanced-analytics">
      <h1>📊 Advanced Analytics Dashboard</h1>

      <div className="time-range-selector">
        <button
          className={timeRange === 'week' ? 'active' : ''}
          onClick={() => setTimeRange('week')}
        >
          Week
        </button>
        <button
          className={timeRange === 'month' ? 'active' : ''}
          onClick={() => setTimeRange('month')}
        >
          Month
        </button>
        <button
          className={timeRange === 'year' ? 'active' : ''}
          onClick={() => setTimeRange('year')}
        >
          Year
        </button>
      </div>

      <div className="stats-grid">
        {userStats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <h3>{stat.label}</h3>
              <p className="stat-value">{stat.value}</p>
              <span className="stat-change">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-container">
        <div className="chart-box">
          <h3>📈 Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.sales || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={timeRange === 'year' ? 'month' : 'day'} />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value}`} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>📦 Orders Volume</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.sales || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={timeRange === 'year' ? 'month' : 'day'} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-box">
          <h3>🛒 Product Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name} (${entry.value}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>📊 Key Metrics</h3>
          <div className="metrics-list">
            <div className="metric-row">
              <span>Average Order Value</span>
              <strong>₹2,450</strong>
            </div>
            <div className="metric-row">
              <span>Customer Retention Rate</span>
              <strong>87%</strong>
            </div>
            <div className="metric-row">
              <span>Conversion Rate</span>
              <strong>6.2%</strong>
            </div>
            <div className="metric-row">
              <span>Top Product</span>
              <strong>Fresh Tomatoes</strong>
            </div>
            <div className="metric-row">
              <span>Peak Order Time</span>
              <strong>7:00 PM - 8:00 PM</strong>
            </div>
            <div className="metric-row">
              <span>Avg. Delivery Time</span>
              <strong>2.3 hours</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
