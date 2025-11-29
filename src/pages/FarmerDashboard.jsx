import { useState, useEffect } from 'react'
import { getProducts, createProduct, updateProduct, deleteProduct } from '../utils/api'
import '../styles/FarmerDashboard.css'

export default function FarmerDashboard({ userData, handleLogout }) {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [orders, setOrders] = useState([
    { id: 101, buyer: 'User1', product: 'Wheat', qty: '20 kg', amount: '₹40', status: 'Pending' },
    { id: 102, buyer: 'User2', product: 'Rice', qty: '10 kg', amount: '₹30', status: 'Delivered' },
    { id: 103, buyer: 'User3', product: 'Wheat', qty: '15 kg', amount: '₹30', status: 'In Transit' }
  ])
  const [newProduct, setNewProduct] = useState({ 
    name: '', 
    description: '',
    quantity: '', 
    price: '',
    unit: 'kg',
    category: 'grains'
  })
  const [showAddForm, setShowAddForm] = useState(false)

  // Load products from API on mount
  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError('')
      
      if (userData?.id) {
        const response = await getProducts({ farmerId: userData.id })
        setProducts(response.products || [])
      } else {
        // Fallback to demo data if no user ID
        setProducts([
          { id: 1, name: 'Wheat', quantity: '100 kg', price: '₹2/kg', status: 'Available' },
          { id: 2, name: 'Rice', quantity: '50 kg', price: '₹3/kg', status: 'Available' },
          { id: 3, name: 'Corn', quantity: '75 kg', price: '₹1.5/kg', status: 'Sold Out' }
        ])
      }
    } catch (err) {
      console.warn('Failed to load products from API, using demo data:', err.message)
      setError('Using demo data. Start server with: npm run server')
      // Fallback to demo data
      setProducts([
        { id: 1, name: 'Wheat', quantity: '100 kg', price: '₹2/kg', status: 'Available' },
        { id: 2, name: 'Rice', quantity: '50 kg', price: '₹3/kg', status: 'Available' },
        { id: 3, name: 'Corn', quantity: '75 kg', price: '₹1.5/kg', status: 'Sold Out' }
      ])
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    { label: 'Total Products', value: products.length.toString(), icon: '📦' },
    { label: 'Total Orders', value: '12', icon: '🛒' },
    { label: 'Revenue', value: '₹2,450', icon: '💰' },
    { label: 'Rating', value: '4.8/5', icon: '⭐' }
  ]

  const addProduct = async (e) => {
    e.preventDefault()
    setError('')

    try {
      // Parse price and quantity
      const priceMatch = newProduct.price.match(/₹?([\d.]+)/)
      const quantityMatch = newProduct.quantity.match(/([\d.]+)\s*(\w+)/)
      
      const price = priceMatch ? parseFloat(priceMatch[1]) : parseFloat(newProduct.price)
      const quantity = quantityMatch ? parseFloat(quantityMatch[1]) : parseFloat(newProduct.quantity)
      const unit = quantityMatch ? quantityMatch[2] : (newProduct.unit || 'kg')

      if (userData?.id) {
        // Use API
        const productData = {
          name: newProduct.name,
          description: newProduct.description || '',
          price: price,
          quantity: quantity,
          unit: unit,
          farmerId: userData.id,
          category: newProduct.category || 'grains'
        }

        const response = await createProduct(productData)
        setProducts([...products, response.product])
      } else {
        // Fallback to local state
        const product = {
          id: Date.now().toString(),
          name: newProduct.name,
          quantity: `${quantity} ${unit}`,
          price: `₹${price}/${unit}`,
          status: 'Available'
        }
        setProducts([...products, product])
      }

      setNewProduct({ 
        name: '', 
        description: '',
        quantity: '', 
        price: '',
        unit: 'kg',
        category: 'grains'
      })
      setShowAddForm(false)
    } catch (err) {
      setError(err.message || 'Failed to create product')
      console.error('Error creating product:', err)
    }
  }

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    try {
      setError('')
      if (userData?.id && typeof productId === 'string') {
        await deleteProduct(productId)
      }
      setProducts(products.filter(p => p.id !== productId))
    } catch (err) {
      setError(err.message || 'Failed to delete product')
      console.error('Error deleting product:', err)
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

            {error && (
              <div style={{ 
                padding: '0.75rem', 
                margin: '1rem 0', 
                background: '#fff3cd', 
                color: '#856404', 
                borderRadius: '5px',
                fontSize: '0.9rem'
              }}>
                {error}
              </div>
            )}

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
                    placeholder="Description (optional)"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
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
                    placeholder="Price (e.g., ₹2/kg or just 2)"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  >
                    <option value="grains">Grains</option>
                    <option value="vegetables">Vegetables</option>
                    <option value="fruits">Fruits</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? 'Adding...' : 'Add Product'}
                </button>
              </form>
            )}

            {loading && products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>Loading products...</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.quantity || `${product.quantity} ${product.unit || 'kg'}`}</td>
                      <td>{product.price || `₹${product.price}/${product.unit || 'kg'}`}</td>
                      <td>
                        <span className={`badge ${(product.status || 'available') === 'available' ? 'available' : 'sold-out'}`}>
                          {product.status || 'Available'}
                        </span>
                      </td>
                      <td>
                        <button 
                          onClick={() => handleDeleteProduct(product.id)}
                          style={{ 
                            padding: '0.25rem 0.5rem', 
                            background: '#dc3545', 
                            color: 'white', 
                            border: 'none',
                            borderRadius: '3px',
                            cursor: 'pointer'
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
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
