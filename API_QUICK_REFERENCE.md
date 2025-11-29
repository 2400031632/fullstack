# API Quick Reference

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm run server
   ```

3. **Import in your component:**
   ```javascript
   import { registerUser, loginUser, createProduct, getProducts } from '../utils/api'
   ```

---

## User APIs

### Register User
```javascript
import { registerUser } from '../utils/api'

const response = await registerUser({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  role: 'farmer' // or 'buyer' or 'admin'
})

console.log(response.user) // User object without password
```

### Login User
```javascript
import { loginUser } from '../utils/api'

const response = await loginUser('john@example.com', 'password123')
console.log(response.user) // User object
```

---

## Product APIs

### Create Product
```javascript
import { createProduct } from '../utils/api'

const response = await createProduct({
  name: 'Wheat',
  description: 'Fresh organic wheat',
  price: 25.50,
  quantity: 100,
  unit: 'kg',
  farmerId: '1234567890',
  category: 'grains'
})

console.log(response.product) // Created product
```

### Get All Products
```javascript
import { getProducts } from '../utils/api'

// Get all products
const allProducts = await getProducts()

// Get products with filters
const farmerProducts = await getProducts({ farmerId: '1234567890' })
const grainProducts = await getProducts({ category: 'grains' })
const availableProducts = await getProducts({ status: 'available' })

console.log(allProducts.products) // Array of products
```

### Get Single Product
```javascript
import { getProduct } from '../utils/api'

const response = await getProduct('1234567891')
console.log(response.product) // Product object
```

### Update Product
```javascript
import { updateProduct } from '../utils/api'

const response = await updateProduct('1234567891', {
  price: 30.00,
  quantity: 150,
  name: 'Premium Wheat'
})

console.log(response.product) // Updated product
```

### Delete Product
```javascript
import { deleteProduct } from '../utils/api'

const response = await deleteProduct('1234567891')
console.log(response.product) // Deleted product
```

---

## Common Patterns

### Pattern 1: Load Data on Mount
```javascript
import { useState, useEffect } from 'react'
import { getProducts } from '../utils/api'

function MyComponent() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const response = await getProducts()
      setProducts(response.products)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>
  return <div>{/* Your UI */}</div>
}
```

### Pattern 2: Create with Error Handling
```javascript
import { useState } from 'react'
import { createProduct } from '../utils/api'

function CreateProductForm() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await createProduct(productData)
      console.log('Created:', response.product)
      // Success handling
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      {/* Form fields */}
      <button disabled={loading}>
        {loading ? 'Creating...' : 'Create'}
      </button>
    </form>
  )
}
```

### Pattern 3: Update with Refresh
```javascript
import { updateProduct, getProducts } from '../utils/api'

const handleUpdate = async (productId, updates) => {
  try {
    await updateProduct(productId, updates)
    // Refresh the list
    const response = await getProducts()
    setProducts(response.products)
  } catch (error) {
    console.error(error)
  }
}
```

### Pattern 4: Delete with Confirmation
```javascript
import { deleteProduct } from '../utils/api'

const handleDelete = async (productId) => {
  if (!window.confirm('Are you sure?')) return

  try {
    await deleteProduct(productId)
    // Remove from state
    setProducts(products.filter(p => p.id !== productId))
  } catch (error) {
    console.error(error)
  }
}
```

---

## Response Formats

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "user": { /* user object */ },
  "product": { /* product object */ },
  "products": [ /* array of products */ ]
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

---

## Error Handling

Always wrap API calls in try-catch:

```javascript
try {
  const response = await someApiFunction()
  // Handle success
} catch (error) {
  // Handle error
  console.error(error.message)
  // Show error to user
}
```

---

## API Base URL

Default: `http://localhost:3001`

To change, create `.env` file:
```
VITE_API_URL=http://your-api-url:3001
```

---

## Testing

1. **Check if server is running:**
   ```bash
   curl http://localhost:3001/health
   ```

2. **Test in browser console:**
   ```javascript
   import { getProducts } from './utils/api'
   getProducts().then(console.log)
   ```

3. **Use the example component:**
   - Import `ApiExample` component
   - Add to your routes
   - Test all API functions interactively

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS error | Make sure server is running on port 3001 |
| API not found | Check `.env` file has correct `VITE_API_URL` |
| Data not updating | Check browser console for errors |
| 401 Unauthorized | Check email/password are correct |
| 404 Not Found | Check product/user ID exists |

---

## Next Steps

1. ✅ Integrate login API into LoginPage
2. ✅ Integrate product APIs into FarmerDashboard
3. ✅ Integrate product APIs into BuyerDashboard
4. Add authentication tokens (JWT)
5. Add request caching
6. Add optimistic updates

