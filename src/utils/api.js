// API Configuration - JSON Server
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

/**
 * Generic API request function
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  }

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body)
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`)
    }

    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// ==================== USER API ====================

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @param {string} userData.name - User's name
 * @param {string} userData.email - User's email
 * @param {string} userData.password - User's password
 * @param {string} userData.role - User's role (farmer, buyer, admin)
 * @returns {Promise<Object>} Response with user data
 */
export async function registerUser(userData) {
  // Check if user already exists
  const existingUsers = await getUsers()
  const existingUser = existingUsers.find(u => u.email === userData.email)
  
  if (existingUser) {
    throw new Error('User with this email already exists')
  }

  const newUser = {
    ...userData,
    createdAt: new Date().toISOString()
  }

  const user = await apiRequest('/users', {
    method: 'POST',
    body: newUser
  })

  // Remove password from response
  const { password, ...userWithoutPassword } = user
  return {
    success: true,
    message: 'User registered successfully',
    user: userWithoutPassword
  }
}

/**
 * Login a user
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise<Object>} Response with user data
 */
export async function loginUser(email, password) {
  const users = await getUsers()
  const user = users.find(u => u.email === email && u.password === password)

  if (!user) {
    throw new Error('Invalid email or password')
  }

  // Remove password from response
  const { password: _, ...userWithoutPassword } = user
  
  return {
    success: true,
    message: 'Login successful',
    user: userWithoutPassword
  }
}

/**
 * Get all users (helper function)
 * @returns {Promise<Array>} Array of users
 */
async function getUsers() {
  return apiRequest('/users', { method: 'GET' })
}

// ==================== PRODUCT API ====================

/**
 * Create a new product
 * @param {Object} productData - Product data
 * @param {string} productData.name - Product name
 * @param {string} productData.description - Product description
 * @param {number} productData.price - Product price
 * @param {number} productData.quantity - Product quantity
 * @param {string} productData.unit - Unit (kg, piece, etc.)
 * @param {string} productData.farmerId - Farmer ID
 * @param {string} productData.category - Product category
 * @returns {Promise<Object>} Response with created product
 */
export async function createProduct(productData) {
  const newProduct = {
    ...productData,
    status: productData.status || 'available',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  const product = await apiRequest('/products', {
    method: 'POST',
    body: newProduct
  })

  return {
    success: true,
    message: 'Product created successfully',
    product
  }
}

/**
 * Get all products (with optional filters)
 * @param {Object} filters - Optional filters
 * @param {string} filters.farmerId - Filter by farmer ID
 * @param {string} filters.category - Filter by category
 * @param {string} filters.status - Filter by status
 * @returns {Promise<Object>} Response with products array
 */
export async function getProducts(filters = {}) {
  let endpoint = '/products'
  
  // JSON Server supports query parameters
  const queryParams = new URLSearchParams()
  if (filters.farmerId) queryParams.append('farmerId', filters.farmerId)
  if (filters.category) queryParams.append('category', filters.category)
  if (filters.status) queryParams.append('status', filters.status)
  
  if (queryParams.toString()) {
    endpoint += `?${queryParams.toString()}`
  }

  const products = await apiRequest(endpoint, { method: 'GET' })
  
  return {
    success: true,
    count: Array.isArray(products) ? products.length : 0,
    products: Array.isArray(products) ? products : []
  }
}

/**
 * Get a single product by ID
 * @param {string} productId - Product ID
 * @returns {Promise<Object>} Response with product data
 */
export async function getProduct(productId) {
  const product = await apiRequest(`/products/${productId}`, { method: 'GET' })
  
  return {
    success: true,
    product
  }
}

/**
 * Update a product
 * @param {string} productId - Product ID
 * @param {Object} updates - Product fields to update
 * @returns {Promise<Object>} Response with updated product
 */
export async function updateProduct(productId, updates) {
  const updatedProduct = {
    ...updates,
    updatedAt: new Date().toISOString()
  }

  const product = await apiRequest(`/products/${productId}`, {
    method: 'PUT',
    body: updatedProduct
  })

  return {
    success: true,
    message: 'Product updated successfully',
    product
  }
}

/**
 * Delete a product
 * @param {string} productId - Product ID
 * @returns {Promise<Object>} Response with deleted product
 */
export async function deleteProduct(productId) {
  const product = await apiRequest(`/products/${productId}`, { method: 'DELETE' })
  
  return {
    success: true,
    message: 'Product deleted successfully',
    product
  }
}

// ==================== ORDER API ====================

/**
 * Get all orders (with optional filters)
 * @param {Object} filters - Optional filters
 * @param {string} filters.buyerId - Filter by buyer ID
 * @param {string} filters.farmerId - Filter by farmer ID
 * @param {string} filters.status - Filter by status
 * @returns {Promise<Object>} Response with orders array
 */
export async function getOrders(filters = {}) {
  let endpoint = '/orders'
  
  const queryParams = new URLSearchParams()
  if (filters.buyerId) queryParams.append('buyerId', filters.buyerId)
  if (filters.farmerId) queryParams.append('farmerId', filters.farmerId)
  if (filters.status) queryParams.append('status', filters.status)
  
  if (queryParams.toString()) {
    endpoint += `?${queryParams.toString()}`
  }

  const orders = await apiRequest(endpoint, { method: 'GET' })
  
  return {
    success: true,
    count: Array.isArray(orders) ? orders.length : 0,
    orders: Array.isArray(orders) ? orders : []
  }
}

/**
 * Create a new order
 * @param {Object} orderData - Order data
 * @returns {Promise<Object>} Response with created order
 */
export async function createOrder(orderData) {
  const newOrder = {
    ...orderData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  const order = await apiRequest('/orders', {
    method: 'POST',
    body: newOrder
  })

  return {
    success: true,
    message: 'Order created successfully',
    order
  }
}

/**
 * Update an order
 * @param {string} orderId - Order ID
 * @param {Object} updates - Order fields to update
 * @returns {Promise<Object>} Response with updated order
 */
export async function updateOrder(orderId, updates) {
  const updatedOrder = {
    ...updates,
    updatedAt: new Date().toISOString()
  }

  const order = await apiRequest(`/orders/${orderId}`, {
    method: 'PUT',
    body: updatedOrder
  })

  return {
    success: true,
    message: 'Order updated successfully',
    order
  }
}

/**
 * Health check
 * @returns {Promise<Object>} API health status
 */
export async function healthCheck() {
  try {
    // JSON Server doesn't have a /health endpoint, so we'll check /users
    await apiRequest('/users', { method: 'GET' })
    return {
      success: true,
      message: 'API is running',
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    throw new Error('API server is not running')
  }
}

// Export API base URL for reference
export { API_BASE_URL }
