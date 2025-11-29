# API Integration Guide

This guide shows you how to use the integrated APIs in your React components.

## Quick Start

### 1. Import the API functions

```javascript
import { 
  registerUser, 
  loginUser, 
  createProduct, 
  getProducts,
  updateProduct,
  deleteProduct 
} from '../utils/api'
```

### 2. Use in your components

All API functions return promises, so use `async/await` or `.then()`.

---

## Example 1: Login with API

### Updated LoginPage.jsx

```javascript
import { useState } from 'react'
import { loginUser } from '../utils/api'
import '../styles/LoginPage.css'

export default function LoginPage({ navigateTo, handleLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('buyer')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')
    setLoading(true)

    try {
      // Call the API
      const response = await loginUser(email, password)
      
      // Check if role matches
      if (response.user.role !== selectedRole) {
        setApiError(`Please login as ${response.user.role}`)
        setLoading(false)
        return
      }

      // Success - call the existing handleLogin function
      handleLogin(response.user.role, response.user)
    } catch (error) {
      // Handle error
      setApiError(error.message || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      {/* ... existing JSX ... */}
      {apiError && <div className="error-message">{apiError}</div>}
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : `Login as ${selectedRole}`}
      </button>
    </div>
  )
}
```

---

## Example 2: User Registration

### Add Registration to LoginPage

```javascript
import { useState } from 'react'
import { registerUser, loginUser } from '../utils/api'

export default function LoginPage({ navigateTo, handleLogin }) {
  const [isRegistering, setIsRegistering] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('buyer')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await registerUser({
        name,
        email,
        password,
        role: selectedRole
      })
      
      // Auto-login after registration
      const loginResponse = await loginUser(email, password)
      handleLogin(loginResponse.user.role, loginResponse.user)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  // ... rest of component
}
```

---

## Example 3: Product Management in FarmerDashboard

### Updated FarmerDashboard.jsx

```javascript
import { useState, useEffect } from 'react'
import { getProducts, createProduct, updateProduct, deleteProduct } from '../utils/api'
import '../styles/FarmerDashboard.css'

export default function FarmerDashboard({ userData, handleLogout }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [newProduct, setNewProduct] = useState({ 
    name: '', 
    description: '',
    quantity: '', 
    price: '',
    unit: 'kg',
    category: 'grains'
  })
  const [showAddForm, setShowAddForm] = useState(false)

  // Load products when component mounts
  useEffect(() => {
    loadProducts()
  }, [])

  // Load products from API
  const loadProducts = async () => {
    try {
      setLoading(true)
      setError('')
      
      // Get products for this farmer
      const response = await getProducts({ farmerId: userData?.id })
      setProducts(response.products || [])
    } catch (err) {
      setError(err.message || 'Failed to load products')
      console.error('Error loading products:', err)
    } finally {
      setLoading(false)
    }
  }

  // Add new product
  const addProduct = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const productData = {
        name: newProduct.name,
        description: newProduct.description || '',
        price: parseFloat(newProduct.price),
        quantity: parseFloat(newProduct.quantity),
        unit: newProduct.unit,
        farmerId: userData?.id,
        category: newProduct.category
      }

      const response = await createProduct(productData)
      
      // Add to local state
      setProducts([...products, response.product])
      
      // Reset form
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
    }
  }

  // Update product
  const handleUpdateProduct = async (productId, updates) => {
    try {
      setError('')
      const response = await updateProduct(productId, updates)
      
      // Update in local state
      setProducts(products.map(p => 
        p.id === productId ? response.product : p
      ))
    } catch (err) {
      setError(err.message || 'Failed to update product')
    }
  }

  // Delete product
  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    try {
      setError('')
      await deleteProduct(productId)
      
      // Remove from local state
      setProducts(products.filter(p => p.id !== productId))
    } catch (err) {
      setError(err.message || 'Failed to delete product')
    }
  }

  if (loading) {
    return <div>Loading products...</div>
  }

  return (
    <div className="farmer-dashboard">
      {error && <div className="error-message">{error}</div>}
      
      {/* Product form */}
      {showAddForm && (
        <form onSubmit={addProduct}>
          <input 
            value={newProduct.name}
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            placeholder="Product Name"
            required
          />
          <input 
            type="number"
            value={newProduct.price}
            onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
            placeholder="Price"
            required
          />
          <input 
            type="number"
            value={newProduct.quantity}
            onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})}
            placeholder="Quantity"
            required
          />
          <button type="submit">Add Product</button>
        </form>
      )}

      {/* Products list */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>₹{product.price}/{product.unit}</td>
              <td>{product.quantity} {product.unit}</td>
              <td>
                <button onClick={() => handleDeleteProduct(product.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

---

## Example 4: Browse Products in BuyerDashboard

### Updated BuyerDashboard.jsx

```javascript
import { useState, useEffect } from 'react'
import { getProducts } from '../utils/api'
import '../styles/BuyerDashboard.css'

export default function BuyerDashboard({ userData, handleLogout, navigateTo }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')

  useEffect(() => {
    loadProducts()
  }, [categoryFilter])

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError('')
      
      const filters = {}
      if (categoryFilter) {
        filters.category = categoryFilter
      }
      if (categoryFilter === 'available') {
        filters.status = 'available'
      }

      const response = await getProducts(filters)
      setProducts(response.products || [])
    } catch (err) {
      setError(err.message || 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  if (loading) {
    return <div>Loading products...</div>
  }

  return (
    <div className="buyer-dashboard">
      {error && <div className="error-message">{error}</div>}
      
      <input 
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select 
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="grains">Grains</option>
        <option value="vegetables">Vegetables</option>
        <option value="fruits">Fruits</option>
      </select>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>₹{product.price}/{product.unit}</p>
            <p>Available: {product.quantity} {product.unit}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
```

---

## Example 5: Error Handling Pattern

Always wrap API calls in try-catch:

```javascript
const handleApiCall = async () => {
  try {
    setLoading(true)
    setError('')
    
    const response = await someApiFunction(data)
    
    // Handle success
    console.log('Success:', response)
    
  } catch (error) {
    // Handle error
    setError(error.message || 'Something went wrong')
    console.error('Error:', error)
  } finally {
    setLoading(false)
  }
}
```

---

## Example 6: Loading States

Show loading indicators:

```javascript
const [loading, setLoading] = useState(false)

// In your JSX:
{loading && <div>Loading...</div>}
{!loading && <YourContent />}
```

---

## Example 7: Real-time Updates

Refresh data after mutations:

```javascript
const handleCreate = async (data) => {
  try {
    await createProduct(data)
    // Refresh the list
    await loadProducts()
  } catch (error) {
    // Handle error
  }
}
```

---

## Common Patterns

### Pattern 1: Load on Mount
```javascript
useEffect(() => {
  loadData()
}, [])
```

### Pattern 2: Load with Filters
```javascript
useEffect(() => {
  loadData(filters)
}, [filters])
```

### Pattern 3: Optimistic Updates
```javascript
// Update UI immediately, then sync with API
setProducts([...products, newProduct])
try {
  await createProduct(newProduct)
} catch (error) {
  // Revert on error
  setProducts(products)
}
```

---

## Testing Your Integration

1. **Start the server:**
   ```bash
   npm run server
   ```

2. **Test in browser console:**
   ```javascript
   import { getProducts } from './utils/api'
   getProducts().then(console.log)
   ```

3. **Check network tab** in browser DevTools to see API calls

---

## Troubleshooting

### Issue: CORS Error
- Make sure server is running on port 3001
- Check that CORS is enabled in server/index.js

### Issue: API not found
- Verify API_BASE_URL in .env file
- Check server is running: `http://localhost:3001/health`

### Issue: Data not updating
- Check browser console for errors
- Verify API response in Network tab
- Make sure you're updating state after API calls

---

## Next Steps

1. Add authentication tokens (JWT)
2. Add request/response interceptors
3. Add caching for better performance
4. Add retry logic for failed requests
5. Add optimistic updates for better UX

