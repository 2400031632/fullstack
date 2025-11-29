# Agri-Connect: Complete Technical Documentation

## Table of Contents
1. [UI/UX Design](#uiux-design)
2. [Routing and Navigation](#routing-and-navigation)
3. [Validation & Form Error Handling](#validation--form-error-handling)
4. [Registration and Login](#registration-and-login)
5. [API Integration](#api-integration)
6. [CRUD Operations](#crud-operations)
7. [Session Storage & Data Persistence](#session-storage--data-persistence)
8. [Git Usage & Version Control](#git-usage--version-control)
9. [Code and React Best Practices](#code-and-react-best-practices)

---

## UI/UX Design

### Overview
Agri-Connect uses a modern, clean design with agricultural green color scheme (#2d5016) to create an intuitive experience for farmers, buyers, and administrators.

### Key Design Principles

#### 1. **Color Scheme**
- Primary: `#2d5016` (agricultural green)
- Secondary: `#558b2f` (light green)
- Accent: `#d32f2f` (red for alerts/logout)
- Neutral: `#f5f5f5` (light gray backgrounds)

#### 2. **Typography**
- Font Family: System fonts for performance
  ```css
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  ```

#### 3. **Responsive Design**
- Mobile-first approach
- Breakpoints: 768px (tablet), 1200px (desktop)
- Flexible grid layouts using CSS Grid

```css
/* Example: Responsive grid */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}
```

#### 4. **Component Hierarchy**
- **Header**: Sticky navigation, logo, user menu
- **Hero Section**: Large call-to-action with animations
- **Cards**: Reusable for products, stats, features
- **Tables**: Data display with proper spacing
- **Forms**: Clear labels, helpful placeholders, error states
- **Buttons**: Consistent sizing, hover effects
- **Navigation Tabs**: Clear active states

#### 5. **Animations & Transitions**
```css
/* Smooth fade-in animations */
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Hover effects */
.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(45, 80, 22, 0.2);
  transition: all 0.3s ease;
}
```

#### 6. **Accessibility**
- Semantic HTML (header, nav, section, footer)
- Proper color contrast ratios
- Keyboard navigation support
- Form labels associated with inputs
- Alt text for icons/emojis with descriptive titles

#### 7. **User Feedback**
- Status badges for order states (Pending, Delivered, In Transit)
- Loading states
- Success/error messages
- Hover tooltips
- Active tab indicators

---

## Routing and Navigation

### Architecture
Agri-Connect uses **client-side routing** via React state management. No external router library (React Router) is needed for this app's simple flow.

### Navigation Flow

```
Landing Page
    ↓
Login Page (Select Role)
    ↓
├─→ Admin Dashboard
├─→ Farmer Dashboard
└─→ Buyer Dashboard
    ↓
Logout → Landing Page
```

### Implementation in App.jsx

```jsx
import { useState } from 'react'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import FarmerDashboard from './pages/FarmerDashboard'
import BuyerDashboard from './pages/BuyerDashboard'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [userRole, setUserRole] = useState(null)
  const [userData, setUserData] = useState(null)

  const handleLogin = (role, user) => {
    setUserRole(role)
    setUserData(user)
    setCurrentPage(`${role}Dashboard`)
  }

  const handleLogout = () => {
    setUserRole(null)
    setUserData(null)
    setCurrentPage('landing')
  }

  const navigateTo = (page) => {
    setCurrentPage(page)
  }

  return (
    <div className="app">
      {currentPage === 'landing' && <LandingPage navigateTo={navigateTo} />}
      {currentPage === 'login' && <LoginPage navigateTo={navigateTo} handleLogin={handleLogin} />}
      {currentPage === 'adminDashboard' && <AdminDashboard userData={userData} handleLogout={handleLogout} />}
      {currentPage === 'farmerDashboard' && <FarmerDashboard userData={userData} handleLogout={handleLogout} />}
      {currentPage === 'buyerDashboard' && <BuyerDashboard userData={userData} handleLogout={handleLogout} />}
    </div>
  )
}

export default App
```

### Navigation Patterns

#### 1. **Link Navigation**
```jsx
// Landing Page → Login
<button onClick={() => navigateTo('login')} className="cta-button">
  Get Started
</button>
```

#### 2. **Tab Navigation**
```jsx
// Within dashboards: switch between tabs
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
</nav>
```

#### 3. **Logout Navigation**
```jsx
<button onClick={handleLogout} className="logout-btn">
  Logout
</button>
```

### To Add React Router (Future Enhancement)

If you want to scale this to use React Router:

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'

<BrowserRouter>
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/farmer" element={<FarmerDashboard />} />
    <Route path="/buyer" element={<BuyerDashboard />} />
  </Routes>
</BrowserRouter>
```

---

## Validation & Form Error Handling

### Form Validation Strategy

#### 1. **HTML5 Validation**
```jsx
// Basic HTML5 validation
<input type="email" placeholder="Enter your email" required />
<input type="password" placeholder="Enter your password" required />
```

#### 2. **Custom Validation (Add to LoginPage.jsx)**

```jsx
const [errors, setErrors] = useState({})

const validateForm = (email, password) => {
  const newErrors = {}
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    newErrors.email = 'Invalid email format'
  }
  
  // Password validation
  if (password.length < 6) {
    newErrors.password = 'Password must be at least 6 characters'
  }
  
  setErrors(newErrors)
  return Object.keys(newErrors).length === 0
}

const handleSubmit = (e) => {
  e.preventDefault()
  if (validateForm(email, password)) {
    const user = {
      email,
      name: email.split('@')[0],
      id: Math.random().toString(36).substr(2, 9)
    }
    handleLogin(selectedRole, user)
  }
}
```

#### 3. **Form Error Display**

```jsx
<div className="form-group">
  <label>Email</label>
  <input 
    type="email" 
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className={errors.email ? 'input-error' : ''}
    required
  />
  {errors.email && <span className="error-text">{errors.email}</span>}
</div>

<style>
  .input-error {
    border-color: #d32f2f !important;
    background-color: #ffebee;
  }
  
  .error-text {
    color: #d32f2f;
    font-size: 0.85rem;
    margin-top: 0.5rem;
    display: block;
  }
</style>
```

#### 4. **Product Form Validation (Farmer Dashboard)**

```jsx
const validateProduct = (product) => {
  const errors = {}
  
  if (!product.name || product.name.trim().length === 0) {
    errors.name = 'Product name is required'
  }
  
  if (!product.quantity || product.quantity.trim().length === 0) {
    errors.quantity = 'Quantity is required'
  }
  
  if (!product.price || isNaN(product.price)) {
    errors.price = 'Valid price is required'
  }
  
  return errors
}

const addProduct = (e) => {
  e.preventDefault()
  const validationErrors = validateProduct(newProduct)
  
  if (Object.keys(validationErrors).length === 0) {
    // Add product
    setProducts([...products, { ...newProduct, id: products.length + 1, status: 'Available' }])
    setNewProduct({ name: '', quantity: '', price: '' })
  } else {
    setFormErrors(validationErrors)
  }
}
```

#### 5. **Error Handling Best Practices**

```jsx
// Try-catch for API calls (future)
const fetchProducts = async () => {
  try {
    const response = await fetch('/api/products')
    if (!response.ok) throw new Error('Failed to fetch products')
    const data = await response.json()
    setProducts(data)
  } catch (error) {
    setError(error.message)
    console.error('Fetch error:', error)
  }
}

// User feedback
{error && (
  <div className="alert alert-error">
    {error}
    <button onClick={() => setError(null)}>×</button>
  </div>
)}

{success && (
  <div className="alert alert-success">
    {success}
  </div>
)}
```

---

## Registration and Login

### Current Implementation (Demo Mode)

The app currently works in **demo mode** — any email/password combination logs in successfully.

### Login Flow

```jsx
// LoginPage.jsx
import { useState } from 'react'
import '../styles/LoginPage.css'

export default function LoginPage({ navigateTo, handleLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('buyer')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && password) {
      const user = {
        email,
        name: email.split('@')[0],
        id: Math.random().toString(36).substr(2, 9)
      }
      handleLogin(selectedRole, user)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>🌾 Agri-Connect</h1>
          <p>Select your role to continue</p>
        </div>

        {/* Role Selection */}
        <div className="role-selection">
          <label className={`role-option ${selectedRole === 'buyer' ? 'active' : ''}`}>
            <input 
              type="radio" 
              value="buyer" 
              checked={selectedRole === 'buyer'}
              onChange={(e) => setSelectedRole(e.target.value)}
            />
            <span>🛒 Buyer</span>
          </label>
          <label className={`role-option ${selectedRole === 'farmer' ? 'active' : ''}`}>
            <input 
              type="radio" 
              value="farmer" 
              checked={selectedRole === 'farmer'}
              onChange={(e) => setSelectedRole(e.target.value)}
            />
            <span>🚜 Farmer</span>
          </label>
          <label className={`role-option ${selectedRole === 'admin' ? 'active' : ''}`}>
            <input 
              type="radio" 
              value="admin" 
              checked={selectedRole === 'admin'}
              onChange={(e) => setSelectedRole(e.target.value)}
            />
            <span>⚙️ Admin</span>
          </label>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
          </button>
        </form>

        <div className="demo-info">
          <p>📝 Demo: Use any email and password to login</p>
        </div>

        <button onClick={() => navigateTo('landing')} className="back-btn">
          ← Back to Home
        </button>
      </div>
    </div>
  )
}
```

### Implementing Real Backend Authentication

```jsx
// Enhanced LoginPage with backend
const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)
  setError(null)

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role: selectedRole })
    })

    if (!response.ok) {
      throw new Error('Invalid credentials')
    }

    const data = await response.json()
    
    // Store token
    localStorage.setItem('authToken', data.token)
    localStorage.setItem('userRole', data.role)
    
    const user = {
      email: data.email,
      name: data.name,
      id: data.userId
    }
    
    handleLogin(selectedRole, user)
  } catch (error) {
    setError(error.message)
  } finally {
    setLoading(false)
  }
}
```

### Registration Form (Future Enhancement)

```jsx
// RegistrationPage.jsx
export default function RegistrationPage({ navigateTo, handleLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'buyer'
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.includes('@')) newErrors.email = 'Valid email required'
    if (formData.password.length < 6) newErrors.password = 'Password must be 6+ characters'
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length === 0) {
      // Call registration API
      // Then redirect to login or auto-login
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="registration-form">
      {/* Form fields with error display */}
    </form>
  )
}
```

---

## API Integration

### Current State
The app uses **mock data** in state. Below is how to integrate with a real backend.

### API Structure

```
Backend API Endpoints:

AUTH
  POST /api/auth/register      - User registration
  POST /api/auth/login         - User login
  POST /api/auth/logout        - User logout

PRODUCTS (Farmer)
  GET    /api/products         - Get all products
  GET    /api/products/:id     - Get product by ID
  POST   /api/products         - Create new product
  PUT    /api/products/:id     - Update product
  DELETE /api/products/:id     - Delete product

ORDERS
  GET    /api/orders           - Get user's orders
  GET    /api/orders/:id       - Get order details
  POST   /api/orders           - Create new order
  PUT    /api/orders/:id       - Update order status

FARMERS
  GET    /api/farmers          - Get all farmers
  GET    /api/farmers/:id      - Get farmer details
  PUT    /api/farmers/:id/verify - Verify farmer (admin)
```

### API Service Layer

```jsx
// src/services/api.js
const API_BASE = 'http://localhost:3001/api'

class APIService {
  constructor() {
    this.token = localStorage.getItem('authToken')
  }

  // Helper method for requests
  async request(endpoint, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers
    })

    if (!response.ok) {
      if (response.status === 401) {
        // Handle unauthorized
        localStorage.removeItem('authToken')
        window.location.href = '/login'
      }
      throw new Error(`API Error: ${response.statusText}`)
    }

    return response.json()
  }

  // Auth methods
  login(email, password, role) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role })
    })
  }

  register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    })
  }

  // Product methods
  getProducts() {
    return this.request('/products')
  }

  createProduct(productData) {
    return this.request('/products', {
      method: 'POST',
      body: JSON.stringify(productData)
    })
  }

  updateProduct(id, productData) {
    return this.request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData)
    })
  }

  deleteProduct(id) {
    return this.request(`/products/${id}`, {
      method: 'DELETE'
    })
  }

  // Order methods
  getOrders() {
    return this.request('/orders')
  }

  createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    })
  }

  updateOrder(id, status) {
    return this.request(`/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    })
  }
}

export default new APIService()
```

### Using API Service in Components

```jsx
// BuyerDashboard.jsx with API integration
import { useEffect, useState } from 'react'
import api from '../services/api'

export default function BuyerDashboard({ userData, handleLogout }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const data = await api.getProducts()
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCheckout = async () => {
    try {
      const orderData = {
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total: cartTotal + 5,
        status: 'Pending'
      }
      
      const result = await api.createOrder(orderData)
      alert('Order placed successfully!')
      setCart([])
      setOrders([result, ...orders])
    } catch (err) {
      alert('Failed to place order: ' + err.message)
    }
  }

  return (
    // JSX...
    {loading && <p>Loading products...</p>}
    {error && <p className="error">{error}</p>}
  )
}
```

---

## CRUD Operations

### Create, Read, Update, Delete patterns in Agri-Connect

### 1. **CREATE - Add Product (Farmer Dashboard)**

```jsx
const [newProduct, setNewProduct] = useState({ name: '', quantity: '', price: '' })

const addProduct = async (e) => {
  e.preventDefault()
  
  if (newProduct.name && newProduct.quantity && newProduct.price) {
    try {
      // API call
      const createdProduct = await api.createProduct(newProduct)
      
      setProducts([...products, createdProduct])
      setNewProduct({ name: '', quantity: '', price: '' })
      setShowAddForm(false)
      alert('Product added successfully!')
    } catch (error) {
      alert('Failed to add product: ' + error.message)
    }
  }
}

// Form JSX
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
  <button type="submit" className="submit-btn">Add Product</button>
</form>
```

### 2. **READ - Display Products**

```jsx
// Single read
const getProductById = async (id) => {
  try {
    const product = await api.getProductById(id)
    return product
  } catch (error) {
    console.error('Failed to fetch product:', error)
  }
}

// List all
useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await api.getProducts()
      setProducts(data)
    } catch (error) {
      setError(error.message)
    }
  }
  fetchData()
}, [])

// Display in table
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
        <td>{product.status}</td>
      </tr>
    ))}
  </tbody>
</table>
```

### 3. **UPDATE - Edit Product**

```jsx
const [editingId, setEditingId] = useState(null)
const [editData, setEditData] = useState({})

const handleEdit = (product) => {
  setEditingId(product.id)
  setEditData(product)
}

const handleSave = async () => {
  try {
    const updated = await api.updateProduct(editingId, editData)
    
    setProducts(products.map(p => 
      p.id === editingId ? updated : p
    ))
    setEditingId(null)
    alert('Product updated successfully!')
  } catch (error) {
    alert('Failed to update: ' + error.message)
  }
}

// In table
<tr key={product.id}>
  <td>
    {editingId === product.id ? (
      <input 
        value={editData.name}
        onChange={(e) => setEditData({...editData, name: e.target.value})}
      />
    ) : product.name}
  </td>
  {editingId === product.id && (
    <button onClick={handleSave}>Save</button>
  )}
</tr>
```

### 4. **DELETE - Remove Product**

```jsx
const handleDelete = async (id) => {
  if (window.confirm('Are you sure you want to delete this product?')) {
    try {
      await api.deleteProduct(id)
      
      setProducts(products.filter(p => p.id !== id))
      alert('Product deleted successfully!')
    } catch (error) {
      alert('Failed to delete: ' + error.message)
    }
  }
}

// In table
<button 
  onClick={() => handleDelete(product.id)}
  className="delete-btn"
>
  Delete
</button>
```

### Complete CRUD Example - Order Management

```jsx
// AdminDashboard.jsx - Orders Tab
const [orders, setOrders] = useState([])
const [filter, setFilter] = useState('all')

// READ - Fetch all orders
useEffect(() => {
  fetchOrders()
}, [])

const fetchOrders = async () => {
  try {
    const data = await api.getOrders()
    setOrders(data)
  } catch (error) {
    console.error('Failed to fetch orders:', error)
  }
}

// UPDATE - Change order status
const updateOrderStatus = async (id, newStatus) => {
  try {
    const updated = await api.updateOrder(id, newStatus)
    
    setOrders(orders.map(order =>
      order.id === id ? updated : order
    ))
  } catch (error) {
    alert('Failed to update order: ' + error.message)
  }
}

// DELETE - Cancel order (if applicable)
const cancelOrder = async (id) => {
  if (window.confirm('Cancel this order?')) {
    try {
      await api.deleteOrder(id)
      setOrders(orders.filter(o => o.id !== id))
    } catch (error) {
      alert('Failed to cancel: ' + error.message)
    }
  }
}

// FILTER - Find specific orders
const filteredOrders = filter === 'all' 
  ? orders 
  : orders.filter(o => o.status === filter)
```

---

## Session Storage & Data Persistence

### 1. **Local Storage for Authentication**

```jsx
// Store token on login
const handleLogin = (user, token) => {
  localStorage.setItem('authToken', token)
  localStorage.setItem('userEmail', user.email)
  localStorage.setItem('userId', user.id)
  localStorage.setItem('userRole', user.role)
  setUserData(user)
}

// Restore session on app load
useEffect(() => {
  const token = localStorage.getItem('authToken')
  const userRole = localStorage.getItem('userRole')
  
  if (token && userRole) {
    // Verify token with backend and restore session
    setUserData({
      email: localStorage.getItem('userEmail'),
      id: localStorage.getItem('userId')
    })
    setCurrentPage(`${userRole}Dashboard`)
  }
}, [])

// Clear session on logout
const handleLogout = () => {
  localStorage.removeItem('authToken')
  localStorage.removeItem('userEmail')
  localStorage.removeItem('userId')
  localStorage.removeItem('userRole')
  setUserData(null)
  setCurrentPage('landing')
}
```

### 2. **Shopping Cart Persistence (Buyer)**

```jsx
// Save cart to localStorage
const updateCart = (newCart) => {
  setCart(newCart)
  localStorage.setItem('cart', JSON.stringify(newCart))
}

const addToCart = (product) => {
  const updatedCart = [...cart, { ...product, quantity: 1 }]
  updateCart(updatedCart)
}

// Restore cart from localStorage
useEffect(() => {
  const savedCart = localStorage.getItem('cart')
  if (savedCart) {
    try {
      setCart(JSON.parse(savedCart))
    } catch (error) {
      console.error('Failed to restore cart:', error)
    }
  }
}, [])

// Clear cart after checkout
const checkout = () => {
  // ... place order ...
  setCart([])
  localStorage.removeItem('cart')
}
```

### 3. **User Preferences (Theme, Language)**

```jsx
// Save preferences
const savePreferences = (preferences) => {
  localStorage.setItem('userPreferences', JSON.stringify({
    theme: 'light',
    language: 'en',
    notifications: true,
    ...preferences
  }))
}

// Load preferences
useEffect(() => {
  const prefs = localStorage.getItem('userPreferences')
  if (prefs) {
    setPreferences(JSON.parse(prefs))
  }
}, [])
```

### 4. **Session Storage (Temporary Data)**

```jsx
// Use sessionStorage for data that should clear on tab close
const saveTemporaryFilter = (filter) => {
  sessionStorage.setItem('activeFilter', filter)
}

const getTemporaryFilter = () => {
  return sessionStorage.getItem('activeFilter') || 'all'
}

// Clear on logout
const handleLogout = () => {
  sessionStorage.clear()
  localStorage.removeItem('authToken')
}
```

### 5. **IndexedDB for Large Data Sets (Future)**

```jsx
// For large product catalogs or order history
import Dexie from 'dexie'

const db = new Dexie('AgriConnectDB')

db.version(1).stores({
  products: '++id, farmerId',
  orders: '++id, buyerId, status',
  farmers: '++id, verified'
})

// Store products
const saveProducts = async (products) => {
  await db.products.bulkAdd(products)
}

// Query products
const getProductsByFarmer = async (farmerId) => {
  return await db.products.where('farmerId').equals(farmerId).toArray()
}
```

---

## Git Usage & Version Control

### Initial Setup (Already Done)

```powershell
# Initialize repository
cd C:\hack\thorn
git init

# Configure user
git config user.email "your_email@example.com"
git config user.name "Your Name"

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Agri-Connect"

# Set branch name
git branch -M main

# Add remote
git remote add origin https://github.com/Kl2400031632/Hackathon.git
```

### Common Git Workflows

#### 1. **Making Changes and Committing**

```powershell
# Check status
git status

# Stage specific files
git add src/pages/BuyerDashboard.jsx
git add src/styles/BuyerDashboard.css

# Or stage all changes
git add .

# Commit with descriptive message
git commit -m "Add currency conversion to INR"

# View commit history
git log --oneline

# See detailed changes
git diff src/pages/BuyerDashboard.jsx
```

#### 2. **Working with Branches**

```powershell
# Create new feature branch
git checkout -b feature/add-payment-gateway

# Make changes and commit
git add .
git commit -m "Implement Razorpay payment gateway"

# Switch back to main
git checkout main

# Merge feature branch
git merge feature/add-payment-gateway

# Delete feature branch
git branch -d feature/add-payment-gateway

# View all branches
git branch -a
```

#### 3. **Pushing and Pulling**

```powershell
# Push to remote
git push -u origin main

# Pull latest changes
git pull origin main

# Push specific branch
git push origin feature/new-feature

# Force push (use carefully!)
git push -f origin main
```

#### 4. **Undoing Changes**

```powershell
# Undo uncommitted changes
git restore src/App.jsx

# Unstage a file
git restore --staged src/App.jsx

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Revert a specific commit
git revert <commit-hash>

# View previous versions
git log --oneline
git show <commit-hash>:src/App.jsx
```

#### 5. **Resolving Merge Conflicts**

```powershell
# When pulling causes conflicts
git pull origin main

# Fix conflicts in editor, then:
git add .
git commit -m "Resolve merge conflicts"
git push origin main
```

#### 6. **Useful Git Commands**

```powershell
# See all commits
git log

# Pretty log format
git log --oneline --graph --all

# See who changed what
git blame src/App.jsx

# Find commits by message
git log --grep="currency"

# Stash changes temporarily
git stash

# Apply stashed changes
git stash pop

# Create tag for release
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin v1.0.0
```

### Current Repository Status

```
Repository: Hackathon
Owner: Kl2400031632
URL: https://github.com/Kl2400031632/Hackathon.git
Branch: main
Commits: 2 (initial + currency conversion)
```

---

## Code and React Best Practices

### 1. **Component Structure**

```jsx
// Good: Organized component with clear sections
import { useState, useEffect } from 'react'
import '../styles/BuyerDashboard.css'

export default function BuyerDashboard({ userData, handleLogout }) {
  // 1. State declarations
  const [activeTab, setActiveTab] = useState('browse')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  // 2. Effects
  useEffect(() => {
    fetchProducts()
  }, [])

  // 3. Event handlers
  const fetchProducts = async () => {
    setLoading(true)
    try {
      // fetch logic
    } finally {
      setLoading(false)
    }
  }

  // 4. Render
  return (
    <div className="buyer-dashboard">
      {/* JSX */}
    </div>
  )
}
```

### 2. **State Management Best Practices**

```jsx
// Good: Manage related state together
const [formData, setFormData] = useState({
  name: '',
  email: '',
  quantity: ''
})

// Bad: Too many separate states
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [quantity, setQuantity] = useState('')

// Good: Update nested state immutably
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  })
}

// Or with modern syntax
const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))
}
```

### 3. **Key Performance Optimizations**

```jsx
// Memoization for expensive components
import { memo } from 'react'

const ProductCard = memo(({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      {/* Rendered only when product or onAddToCart changes */}
    </div>
  )
})

// useCallback to stabilize function references
import { useCallback } from 'react'

const addToCart = useCallback((product) => {
  setCart(prev => [...prev, product])
}, [])

// useMemo for expensive computations
import { useMemo } from 'react'

const filteredProducts = useMemo(() => {
  return products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
}, [products, searchTerm])
```

### 4. **Error Handling & User Feedback**

```jsx
// Good: Comprehensive error handling
const [error, setError] = useState(null)
const [success, setSuccess] = useState(null)

const handleAction = async () => {
  setError(null)
  setSuccess(null)
  
  try {
    const result = await apiCall()
    setSuccess('Action completed successfully!')
    // Update UI
  } catch (err) {
    setError(err.message)
    console.error('Error details:', err)
  }
}

// Display feedback
{error && (
  <div className="alert alert-error" role="alert">
    {error}
    <button onClick={() => setError(null)}>Dismiss</button>
  </div>
)}

{success && (
  <div className="alert alert-success" role="alert">
    {success}
  </div>
)}
```

### 5. **Conditional Rendering**

```jsx
// Good: Clear, readable patterns
{loading && <Spinner />}
{error && <ErrorMessage error={error} />}
{!loading && !error && data.length === 0 && <EmptyState />}
{!loading && !error && data.length > 0 && <DataList data={data} />}

// Or with component logic
const renderContent = () => {
  if (loading) return <Spinner />
  if (error) return <ErrorMessage error={error} />
  if (data.length === 0) return <EmptyState />
  return <DataList data={data} />
}

return <div>{renderContent()}</div>
```

### 6. **Event Handler Patterns**

```jsx
// Good: Separate handlers with clear names
const handleAddProduct = (e) => {
  e.preventDefault()
  // Logic
}

const handleUpdateStatus = (id, newStatus) => {
  // Logic
}

const handleDeleteProduct = (id) => {
  if (window.confirm('Delete this product?')) {
    // Logic
  }
}

// Apply them in JSX
<button onClick={handleAddProduct}>Add</button>
<button onClick={() => handleUpdateStatus(id, status)}>Update</button>
<button onClick={() => handleDeleteProduct(id)}>Delete</button>
```

### 7. **Props & Prop Drilling Solutions**

```jsx
// Good: Use context to avoid prop drilling
import { createContext, useContext } from 'react'

const UserContext = createContext()

// Provider
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

// Consumer
const useUser = () => {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUser must be used within UserProvider')
  return context
}

// In component
const MyComponent = () => {
  const { user } = useUser()
  return <div>Welcome, {user.name}</div>
}
```

### 8. **Code Organization**

```
src/
├── components/          # Reusable components
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── Card.jsx
├── pages/              # Page components (full pages)
│   ├── AdminDashboard.jsx
│   ├── FarmerDashboard.jsx
│   └── BuyerDashboard.jsx
├── services/           # API and external services
│   ├── api.js
│   └── auth.js
├── hooks/              # Custom React hooks
│   ├── useAuth.js
│   └── useProducts.js
├── styles/             # CSS files
│   ├── AdminDashboard.css
│   └── common.css
├── utils/              # Utility functions
│   ├── validators.js
│   └── formatters.js
└── App.jsx            # Root component
```

### 9. **Custom Hooks**

```jsx
// src/hooks/useAuth.js
import { useState } from 'react'

export const useAuth = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      // Login logic
      setUser({ email })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
  }

  return { user, loading, error, login, logout }
}

// Usage
const MyComponent = () => {
  const { user, login, logout } = useAuth()
  return (
    <>
      {user ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={() => login('email@example.com', 'pass')}>Login</button>
      )}
    </>
  )
}
```

### 10. **Accessibility (A11y)**

```jsx
// Good: Semantic HTML and ARIA attributes
<header>
  <nav role="navigation" aria-label="Main navigation">
    <ul>
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
    </ul>
  </nav>
</header>

// Form with labels
<div className="form-group">
  <label htmlFor="email">Email Address</label>
  <input 
    id="email"
    type="email" 
    aria-required="true"
    aria-describedby="email-help"
  />
  <small id="email-help">We'll never share your email.</small>
</div>

// Buttons with accessible names
<button 
  onClick={handleDelete}
  aria-label="Delete product"
  title="Delete this product"
>
  🗑️
</button>

// Loading state
{loading && <div role="status" aria-live="polite">Loading...</div>}

// Lists
<ul role="list">
  {items.map(item => (
    <li key={item.id} role="listitem">{item.name}</li>
  ))}
</ul>
```

---

## Summary

### Agri-Connect Architecture

```
Frontend (React + Vite)
├── UI/UX Design (CSS, responsive, green theme)
├── Routing (state-based navigation)
├── Form Validation (HTML5 + custom)
├── Authentication (login/logout, role-based)
├── API Integration (fetch, error handling)
├── CRUD Operations (products, orders, farmers)
├── Data Persistence (localStorage, sessionStorage)
├── Version Control (Git, GitHub)
└── React Best Practices (hooks, state, performance)
```

### Next Steps to Deploy

1. **Backend Setup**
   - Node.js/Express server with authentication
   - Database (MongoDB/PostgreSQL)
   - API endpoints for all resources

2. **Deployment**
   - Frontend: Vercel, Netlify, or GitHub Pages
   - Backend: Heroku, AWS, or DigitalOcean
   - Database: MongoDB Atlas, RDS, or hosted Postgres

3. **Security**
   - HTTPS/SSL certificates
   - Authentication tokens (JWT)
   - CORS configuration
   - Input sanitization

4. **Testing**
   - Unit tests (Jest + React Testing Library)
   - Integration tests
   - E2E tests (Cypress, Playwright)

---

**Happy coding! 🚀**
