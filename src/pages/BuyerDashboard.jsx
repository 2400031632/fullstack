import { useState } from 'react'
import '../styles/BuyerDashboard.css'

export default function BuyerDashboard({ userData, handleLogout }) {
  const [activeTab, setActiveTab] = useState('browse')
  const [cart, setCart] = useState([])
  const [products, setProducts] = useState([
    { id: 1, name: 'Fresh Wheat', price: 2, unit: '/kg', farmer: 'Raj Kumar', rating: 4.8, available: true },
    { id: 2, name: 'Organic Rice', price: 3, unit: '/kg', farmer: 'Priya Singh', rating: 4.9, available: true },
    { id: 3, name: 'Sweet Corn', price: 1.5, unit: '/kg', farmer: 'Amit Patel', rating: 4.5, available: true },
    { id: 4, name: 'Farm Fresh Vegetables', price: 25, unit: '/bundle', farmer: 'Raj Kumar', rating: 4.7, available: true },
    { id: 5, name: 'Organic Tomatoes', price: 2.5, unit: '/kg', farmer: 'Priya Singh', rating: 4.6, available: true },
    { id: 6, name: 'Fresh Potatoes', price: 1, unit: '/kg', farmer: 'Amit Patel', rating: 4.4, available: true }
  ])
  const [orders, setOrders] = useState([
    { id: 101, product: 'Wheat', quantity: '20 kg', total: '₹40', status: 'Delivered', date: 'Nov 15' },
    { id: 102, product: 'Rice', quantity: '10 kg', total: '₹30', status: 'In Transit', date: 'Nov 22' },
    { id: 103, product: 'Corn', quantity: '5 kg', total: '₹7.50', status: 'Pending', date: 'Nov 28' }
  ])
  const [searchTerm, setSearchTerm] = useState('')

  const stats = [
    { label: 'Total Orders', value: '8', icon: '📦' },
    { label: 'Total Spent', value: '₹245', icon: '💰' },
    { label: 'Saved Items', value: '3', icon: '❤️' },
    { label: 'Member Since', value: '3 months', icon: '📅' }
  ]

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const checkout = () => {
    if (cart.length > 0) {
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const newOrder = {
        id: Math.max(...orders.map(o => o.id), 0) + 1,
        product: cart.map(i => i.name).join(', '),
        quantity: cart.reduce((sum, i) => sum + i.quantity, 0) + ' items',
        total: '₹' + total.toFixed(2),
        status: 'Pending',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      }
      setOrders([newOrder, ...orders])
      setCart([])
      alert('Order placed successfully!')
    }
  }

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.farmer.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className="buyer-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>🛒 Buyer Dashboard</h1>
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
          className={`nav-tab ${activeTab === 'browse' ? 'active' : ''}`}
          onClick={() => setActiveTab('browse')}
        >
          Browse Products
        </button>
        <button 
          className={`nav-tab ${activeTab === 'cart' ? 'active' : ''}`}
          onClick={() => setActiveTab('cart')}
        >
          Cart ({cart.length})
        </button>
        <button 
          className={`nav-tab ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          My Orders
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

            <div className="quick-action">
              <h3>Get Started</h3>
              <p>Browse fresh products from local farmers and place your orders today!</p>
              <button onClick={() => setActiveTab('browse')} className="action-btn">
                Browse Products →
              </button>
            </div>
          </div>
        )}

        {/* Browse Products Tab */}
        {activeTab === 'browse' && (
          <div className="tab-content">
            <h2>Browse Products</h2>
            <div className="search-bar">
              <input 
                type="text" 
                placeholder="Search products or farmers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="products-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-header">
                    <h3>{product.name}</h3>
                    <span className="rating">⭐ {product.rating}</span>
                  </div>
                  <p className="farmer-name">By {product.farmer}</p>
                    <div className="product-details">
                    <span className="price">₹{product.price}<small>{product.unit}</small></span>
                    <span className={`availability ${product.available ? 'available' : 'unavailable'}`}>
                      {product.available ? '✓ Available' : '✗ Out of Stock'}
                    </span>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="add-to-cart-btn"
                    disabled={!product.available}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cart Tab */}
        {activeTab === 'cart' && (
          <div className="tab-content">
            <h2>Shopping Cart</h2>
            {cart.length === 0 ? (
              <div className="empty-state">
                <p>Your cart is empty</p>
                <button onClick={() => setActiveTab('browse')} className="action-btn">
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <table className="cart-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Subtotal</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map(item => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>₹{item.price}{item.unit}</td>
                        <td>{item.quantity}</td>
                        <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                        <td>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="remove-btn"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="cart-summary">
                  <div className="summary-item">
                    <span>Subtotal:</span>
                    <span>₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-item">
                    <span>Shipping:</span>
                    <span>₹5.00</span>
                  </div>
                  <div className="summary-item total">
                    <span>Total:</span>
                    <span>₹{(cartTotal + 5).toFixed(2)}</span>
                  </div>
                  <button onClick={checkout} className="checkout-btn">
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="tab-content">
            <h2>My Orders</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Product(s)</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.product}</td>
                    <td>{order.quantity}</td>
                    <td>{order.total}</td>
                    <td><span className={`status ${order.status.toLowerCase().replace(' ', '-')}`}>{order.status}</span></td>
                    <td>{order.date}</td>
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
