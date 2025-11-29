import { useState } from 'react'
import '../styles/FarmerDashboard.css'

export default function FarmerDashboard({ userData, handleLogout }) {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState([
    { id: 1, name: 'Wheat', quantity: '100 kg', price: '₹2/kg', status: 'Available' },
    { id: 2, name: 'Rice', quantity: '50 kg', price: '₹3/kg', status: 'Available' },
    { id: 3, name: 'Corn', quantity: '75 kg', price: '₹1.5/kg', status: 'Sold Out' }
  ])
  const [orders, setOrders] = useState([
    { id: 101, buyer: 'User1', product: 'Wheat', qty: '20 kg', amount: '₹40', status: 'Pending' },
    { id: 102, buyer: 'User2', product: 'Rice', qty: '10 kg', amount: '₹30', status: 'Delivered' },
    { id: 103, buyer: 'User3', product: 'Wheat', qty: '15 kg', amount: '₹30', status: 'In Transit' }
  ])
  const [newProduct, setNewProduct] = useState({ name: '', quantity: '', price: '' })
  const [showAddForm, setShowAddForm] = useState(false)

  const stats = [
    { label: 'Total Products', value: '3', icon: '📦' },
    { label: 'Total Orders', value: '12', icon: '🛒' },
    { label: 'Revenue', value: '₹2,450', icon: '💰' },
    { label: 'Rating', value: '4.8/5', icon: '⭐' }
  ]

  const addProduct = (e) => {
    e.preventDefault()
    if (newProduct.name && newProduct.quantity && newProduct.price) {
      const product = {
        id: products.length + 1,
        ...newProduct,
        status: 'Available'
      }
      setProducts([...products, product])
      setNewProduct({ name: '', quantity: '', price: '' })
      setShowAddForm(false)
    }
  }

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o))
  }

  return (
    <div className="farmer-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>🚜 Farmer Dashboard</h1>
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
          className={`nav-tab ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          My Products
        </button>
        <button 
          className={`nav-tab ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Orders
        </button>
        <button 
          className={`nav-tab ${activeTab === 'earnings' ? 'active' : ''}`}
          onClick={() => setActiveTab('earnings')}
        >
          Earnings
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

            <div className="recent-orders">
              <h3>Recent Orders</h3>
              <table className="activity-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Buyer</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 3).map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.buyer}</td>
                      <td>{order.product}</td>
                      <td>{order.qty}</td>
                      <td>{order.amount}</td>
                      <td><span className={`status ${order.status.toLowerCase().replace(' ', '-')}`}>{order.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>My Products</h2>
              <button onClick={() => setShowAddForm(!showAddForm)} className="add-btn">
                {showAddForm ? '✕ Cancel' : '+ Add Product'}
              </button>
            </div>

            {showAddForm && (
              <form onSubmit={addProduct} className="add-form">
                <div className="form-group">
                  <input 
                    type="text" 
                    placeholder="Product Name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="text" 
                    placeholder="Quantity (e.g., 100 kg)"
                    value={newProduct.quantity}
                    onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="text" 
                    placeholder="Price (e.g., ₹2/kg)"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    required
                  />
                </div>
                <button type="submit" className="submit-btn">Add Product</button>
              </form>
            )}

            <table className="data-table">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.quantity}</td>
                    <td>{product.price}</td>
                    <td><span className={`badge ${product.status === 'Available' ? 'available' : 'sold-out'}`}>{product.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="tab-content">
            <h2>Order Management</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Buyer</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.buyer}</td>
                    <td>{order.product}</td>
                    <td>{order.qty}</td>
                    <td>{order.amount}</td>
                    <td><span className={`status ${order.status.toLowerCase().replace(' ', '-')}`}>{order.status}</span></td>
                    <td>
                      {order.status === 'Pending' && (
                        <select 
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="status-select"
                        >
                          <option value="Pending">Update Status</option>
                          <option value="In Transit">In Transit</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Earnings Tab */}
        {activeTab === 'earnings' && (
          <div className="tab-content">
            <h2>Earnings</h2>
            <div className="earnings-summary">
              <div className="earnings-card">
                <h3>This Month</h3>
                <p className="amount">₹1,250</p>
              </div>
              <div className="earnings-card">
                <h3>Total Earnings</h3>
                <p className="amount">₹5,680</p>
              </div>
              <div className="earnings-card">
                <h3>Pending Payouts</h3>
                <p className="amount">₹340</p>
              </div>
            </div>

            <h3 style={{marginTop: '2rem'}}>Payment History</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Orders</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Nov 20, 2025</td>
                  <td>5</td>
                  <td>₹350</td>
                  <td><span className="badge completed">Paid</span></td>
                </tr>
                <tr>
                  <td>Nov 15, 2025</td>
                  <td>3</td>
                  <td>₹220</td>
                  <td><span className="badge completed">Paid</span></td>
                </tr>
                <tr>
                  <td>Nov 28, 2025</td>
                  <td>4</td>
                  <td>₹340</td>
                  <td><span className="badge pending">Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
