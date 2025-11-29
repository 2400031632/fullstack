/**
 * Example component showing how to use all API functions
 * This is a reference component - you can copy patterns from here
 */

import { useState, useEffect } from 'react'
import { 
  registerUser, 
  loginUser, 
  createProduct, 
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  healthCheck
} from '../utils/api'

export default function ApiExample() {
  // State management
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  
  // User state
  const [user, setUser] = useState(null)
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'buyer'
  })
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })
  
  // Product state
  const [products, setProducts] = useState([])
  const [productData, setProductData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    unit: 'kg',
    category: 'grains',
    farmerId: ''
  })

  // Check API health on mount
  useEffect(() => {
    checkHealth()
  }, [])

  // ==================== API HEALTH CHECK ====================
  const checkHealth = async () => {
    try {
      const response = await healthCheck()
      setMessage(`API Status: ${response.message}`)
    } catch (err) {
      setError('API server is not running. Start it with: npm run server')
    }
  }

  // ==================== USER REGISTRATION ====================
  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const response = await registerUser(registerData)
      setMessage(`Registration successful! User ID: ${response.user.id}`)
      setUser(response.user)
      
      // Clear form
      setRegisterData({ name: '', email: '', password: '', role: 'buyer' })
    } catch (err) {
      setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  // ==================== USER LOGIN ====================
  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const response = await loginUser(loginData.email, loginData.password)
      setMessage(`Login successful! Welcome ${response.user.name}`)
      setUser(response.user)
      
      // Clear form
      setLoginData({ email: '', password: '' })
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  // ==================== LOAD PRODUCTS ====================
  const loadProducts = async () => {
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const response = await getProducts()
      setProducts(response.products || [])
      setMessage(`Loaded ${response.count} products`)
    } catch (err) {
      setError(err.message || 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  // ==================== CREATE PRODUCT ====================
  const handleCreateProduct = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const productPayload = {
        ...productData,
        price: parseFloat(productData.price),
        quantity: parseFloat(productData.quantity)
      }

      const response = await createProduct(productPayload)
      setMessage(`Product created: ${response.product.name}`)
      
      // Refresh products list
      await loadProducts()
      
      // Clear form
      setProductData({
        name: '',
        description: '',
        price: '',
        quantity: '',
        unit: 'kg',
        category: 'grains',
        farmerId: user?.id || ''
      })
    } catch (err) {
      setError(err.message || 'Failed to create product')
    } finally {
      setLoading(false)
    }
  }

  // ==================== UPDATE PRODUCT ====================
  const handleUpdateProduct = async (productId) => {
    const newPrice = prompt('Enter new price:')
    if (!newPrice) return

    setLoading(true)
    setError('')
    setMessage('')

    try {
      const response = await updateProduct(productId, {
        price: parseFloat(newPrice)
      })
      setMessage(`Product updated: ${response.product.name}`)
      
      // Refresh products list
      await loadProducts()
    } catch (err) {
      setError(err.message || 'Failed to update product')
    } finally {
      setLoading(false)
    }
  }

  // ==================== DELETE PRODUCT ====================
  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    setLoading(true)
    setError('')
    setMessage('')

    try {
      const response = await deleteProduct(productId)
      setMessage(`Product deleted: ${response.product.name}`)
      
      // Refresh products list
      await loadProducts()
    } catch (err) {
      setError(err.message || 'Failed to delete product')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>API Integration Examples</h1>
      
      {/* Status Messages */}
      {message && (
        <div style={{ 
          padding: '1rem', 
          background: '#d4edda', 
          color: '#155724', 
          borderRadius: '5px',
          marginBottom: '1rem'
        }}>
          {message}
        </div>
      )}
      
      {error && (
        <div style={{ 
          padding: '1rem', 
          background: '#f8d7da', 
          color: '#721c24', 
          borderRadius: '5px',
          marginBottom: '1rem'
        }}>
          {error}
        </div>
      )}

      {/* User Section */}
      <section style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h2>User Management</h2>
        
        {user && (
          <div style={{ marginBottom: '1rem', padding: '0.5rem', background: '#e7f3ff' }}>
            <strong>Logged in as:</strong> {user.name} ({user.role})
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleRegister} style={{ marginBottom: '1rem' }}>
          <h3>Register New User</h3>
          <input
            type="text"
            placeholder="Name"
            value={registerData.name}
            onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
            required
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="email"
            placeholder="Email"
            value={registerData.email}
            onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
            required
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={registerData.password}
            onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
            required
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <select
            value={registerData.role}
            onChange={(e) => setRegisterData({...registerData, role: e.target.value})}
            style={{ margin: '0.5rem', padding: '0.5rem' }}
          >
            <option value="buyer">Buyer</option>
            <option value="farmer">Farmer</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" disabled={loading} style={{ margin: '0.5rem', padding: '0.5rem 1rem' }}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        {/* Login Form */}
        <form onSubmit={handleLogin}>
          <h3>Login</h3>
          <input
            type="email"
            placeholder="Email"
            value={loginData.email}
            onChange={(e) => setLoginData({...loginData, email: e.target.value})}
            required
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) => setLoginData({...loginData, password: e.target.value})}
            required
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <button type="submit" disabled={loading} style={{ margin: '0.5rem', padding: '0.5rem 1rem' }}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </section>

      {/* Product Section */}
      <section style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h2>Product Management</h2>
        
        <button 
          onClick={loadProducts} 
          disabled={loading}
          style={{ marginBottom: '1rem', padding: '0.5rem 1rem' }}
        >
          {loading ? 'Loading...' : 'Load Products'}
        </button>

        {/* Create Product Form */}
        <form onSubmit={handleCreateProduct} style={{ marginBottom: '1rem' }}>
          <h3>Create Product</h3>
          <input
            type="text"
            placeholder="Product Name"
            value={productData.name}
            onChange={(e) => setProductData({...productData, name: e.target.value})}
            required
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="text"
            placeholder="Description"
            value={productData.description}
            onChange={(e) => setProductData({...productData, description: e.target.value})}
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="number"
            placeholder="Price"
            value={productData.price}
            onChange={(e) => setProductData({...productData, price: e.target.value})}
            required
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="number"
            placeholder="Quantity"
            value={productData.quantity}
            onChange={(e) => setProductData({...productData, quantity: e.target.value})}
            required
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="text"
            placeholder="Unit (kg, piece, etc.)"
            value={productData.unit}
            onChange={(e) => setProductData({...productData, unit: e.target.value})}
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="text"
            placeholder="Category"
            value={productData.category}
            onChange={(e) => setProductData({...productData, category: e.target.value})}
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <input
            type="text"
            placeholder="Farmer ID (or leave empty)"
            value={productData.farmerId}
            onChange={(e) => setProductData({...productData, farmerId: e.target.value})}
            style={{ margin: '0.5rem', padding: '0.5rem', width: '200px' }}
          />
          <button type="submit" disabled={loading} style={{ margin: '0.5rem', padding: '0.5rem 1rem' }}>
            {loading ? 'Creating...' : 'Create Product'}
          </button>
        </form>

        {/* Products List */}
        {products.length > 0 && (
          <div>
            <h3>Products ({products.length})</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f0f0f0' }}>
                  <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>Name</th>
                  <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>Price</th>
                  <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>Quantity</th>
                  <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{product.name}</td>
                    <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>
                      ₹{product.price}/{product.unit}
                    </td>
                    <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>
                      {product.quantity} {product.unit}
                    </td>
                    <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>
                      <button 
                        onClick={() => handleUpdateProduct(product.id)}
                        style={{ marginRight: '0.5rem', padding: '0.25rem 0.5rem' }}
                      >
                        Update
                      </button>
                      <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        style={{ padding: '0.25rem 0.5rem', background: '#dc3545', color: 'white', border: 'none' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

