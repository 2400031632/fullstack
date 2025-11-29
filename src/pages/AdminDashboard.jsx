import { useState } from 'react'
import '../styles/AdminDashboard.css'

export default function AdminDashboard({ userData, handleLogout }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [farmers, setFarmers] = useState([
    { id: 1, name: 'Raj Kumar', location: 'Punjab', products: 5, verified: true },
    { id: 2, name: 'Priya Singh', location: 'Haryana', products: 3, verified: true },
    { id: 3, name: 'Amit Patel', location: 'Gujarat', products: 7, verified: false }
  ])
  const [orders, setOrders] = useState([
    { id: 101, buyer: 'User1', farmer: 'Raj Kumar', product: 'Wheat', amount: '$120', status: 'Completed' },
    { id: 102, buyer: 'User2', farmer: 'Priya Singh', product: 'Rice', amount: '$85', status: 'Pending' },
    { id: 103, buyer: 'User3', farmer: 'Amit Patel', product: 'Corn', amount: '$150', status: 'Completed' }
  ])
  const [users, setUsers] = useState([
    { id: 1, name: 'Rahul Sharma', email: 'rahul@agri.com', role: 'Buyer', active: true },
    { id: 2, name: 'Sneha Desai', email: 'sneha@agri.com', role: 'Farmer', active: true },
    { id: 3, name: 'Vikram Singh', email: 'vikram@agri.com', role: 'Buyer', active: false }
  ])

  const stats = [
    { label: 'Total Users', value: '1,250', icon: '👥' },
    { label: 'Active Farmers', value: '342', icon: '🚜' },
    { label: 'Total Orders', value: '5,678', icon: '📦' },
    { label: 'Revenue', value: '$45,230', icon: '💰' }
  ]

  const verifyFarmer = (id) => {
    setFarmers(farmers.map(f => f.id === id ? { ...f, verified: true } : f))
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>⚙️ Admin Dashboard</h1>
          <p>Welcome, {userData?.name}</p>
        </div>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-nav">
        <button 
          className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`nav-tab ${activeTab === 'farmers' ? 'active' : ''}`}
          onClick={() => setActiveTab('farmers')}
        >
          Farmers
        </button>
        <button 
          className={`nav-tab ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Orders
        </button>
        <button 
          className={`nav-tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
      </nav>

      {/* Content */}
      <div className="dashboard-content">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="tab-content">
            <h2>Overview</h2>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-info">
                    <p className="stat-label">{stat.label}</p>
                    <h3 className="stat-value">{stat.value}</h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="recent-activity">
              <h3>Recent Orders</h3>
              <table className="activity-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Buyer</th>
                    <th>Farmer</th>
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.buyer}</td>
                      <td>{order.farmer}</td>
                      <td>{order.product}</td>
                      <td>{order.amount}</td>
                      <td><span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Farmers Tab */}
        {activeTab === 'farmers' && (
          <div className="tab-content">
            <h2>Manage Farmers</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Products</th>
                  <th>Verified</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {farmers.map(farmer => (
                  <tr key={farmer.id}>
                    <td>{farmer.name}</td>
                    <td>{farmer.location}</td>
                    <td>{farmer.products}</td>
                    <td>
                      <span className={`badge ${farmer.verified ? 'verified' : 'pending'}`}>
                        {farmer.verified ? '✓ Verified' : '⏳ Pending'}
                      </span>
                    </td>
                    <td>
                      {!farmer.verified && (
                        <button 
                          className="action-btn"
                          onClick={() => verifyFarmer(farmer.id)}
                        >
                          Verify
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="tab-content">
            <h2>All Orders</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Buyer</th>
                  <th>Farmer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.buyer}</td>
                    <td>{order.farmer}</td>
                    <td>{order.product}</td>
                    <td>{order.amount}</td>
                    <td><span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="tab-content">
            <h2>Manage Users</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      <span className={`badge ${user.active ? 'active' : 'inactive'}`}>
                        {user.active ? '🟢 Active' : '🔴 Inactive'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
