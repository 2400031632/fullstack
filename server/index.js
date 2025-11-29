import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import fs from 'fs/promises'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Data file path
const DATA_DIR = join(__dirname, 'data')
const USERS_FILE = join(DATA_DIR, 'users.json')
const PRODUCTS_FILE = join(DATA_DIR, 'products.json')

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
  } catch (error) {
    console.error('Error creating data directory:', error)
  }
}

// Initialize data files if they don't exist
async function initializeData() {
  await ensureDataDir()
  
  try {
    await fs.access(USERS_FILE)
  } catch {
    await fs.writeFile(USERS_FILE, JSON.stringify([], null, 2))
  }
  
  try {
    await fs.access(PRODUCTS_FILE)
  } catch {
    await fs.writeFile(PRODUCTS_FILE, JSON.stringify([], null, 2))
  }
}

// Helper functions to read/write data
async function readUsers() {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

async function writeUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2))
}

async function readProducts() {
  try {
    const data = await fs.readFile(PRODUCTS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

async function writeProducts(products) {
  await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2))
}

// ==================== USER ROUTES ====================

// POST /register - User registration
app.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    // Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required (name, email, password, role)'
      })
    }

    if (!['farmer', 'buyer', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Role must be one of: farmer, buyer, admin'
      })
    }

    const users = await readUsers()

    // Check if user already exists
    const existingUser = users.find(u => u.email === email)
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this email already exists'
      })
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In production, hash this password!
      role,
      createdAt: new Date().toISOString()
    }

    users.push(newUser)
    await writeUsers(users)

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: userWithoutPassword
    })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// POST /login - User login
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      })
    }

    const users = await readUsers()

    // Find user
    const user = users.find(u => u.email === email && u.password === password)

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user

    res.json({
      success: true,
      message: 'Login successful',
      user: userWithoutPassword
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// ==================== PRODUCT ROUTES ====================

// POST /products - Create a new product
app.post('/products', async (req, res) => {
  try {
    const { name, description, price, quantity, unit, farmerId, category } = req.body

    // Validation
    if (!name || !price || !quantity || !farmerId) {
      return res.status(400).json({
        success: false,
        message: 'Required fields: name, price, quantity, farmerId'
      })
    }

    const products = await readProducts()

    // Create new product
    const newProduct = {
      id: Date.now().toString(),
      name,
      description: description || '',
      price: parseFloat(price),
      quantity: parseFloat(quantity),
      unit: unit || 'kg',
      farmerId,
      category: category || 'general',
      status: 'available',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    products.push(newProduct)
    await writeProducts(products)

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product: newProduct
    })
  } catch (error) {
    console.error('Create product error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// GET /products - Get all products (with optional filters)
app.get('/products', async (req, res) => {
  try {
    const { farmerId, category, status } = req.query
    let products = await readProducts()

    // Apply filters
    if (farmerId) {
      products = products.filter(p => p.farmerId === farmerId)
    }
    if (category) {
      products = products.filter(p => p.category === category)
    }
    if (status) {
      products = products.filter(p => p.status === status)
    }

    res.json({
      success: true,
      count: products.length,
      products
    })
  } catch (error) {
    console.error('Get products error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// GET /products/:id - Get a single product
app.get('/products/:id', async (req, res) => {
  try {
    const { id } = req.params
    const products = await readProducts()
    const product = products.find(p => p.id === id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.json({
      success: true,
      product
    })
  } catch (error) {
    console.error('Get product error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// PUT /products/:id - Update a product
app.put('/products/:id', async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    const products = await readProducts()
    const productIndex = products.findIndex(p => p.id === id)

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    // Update product (preserve id and timestamps)
    const updatedProduct = {
      ...products[productIndex],
      ...updates,
      id: products[productIndex].id, // Don't allow id change
      createdAt: products[productIndex].createdAt, // Preserve creation date
      updatedAt: new Date().toISOString()
    }

    products[productIndex] = updatedProduct
    await writeProducts(products)

    res.json({
      success: true,
      message: 'Product updated successfully',
      product: updatedProduct
    })
  } catch (error) {
    console.error('Update product error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// DELETE /products/:id - Delete a product
app.delete('/products/:id', async (req, res) => {
  try {
    const { id } = req.params
    const products = await readProducts()
    const productIndex = products.findIndex(p => p.id === id)

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    const deletedProduct = products[productIndex]
    products.splice(productIndex, 1)
    await writeProducts(products)

    res.json({
      success: true,
      message: 'Product deleted successfully',
      product: deletedProduct
    })
  } catch (error) {
    console.error('Delete product error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString()
  })
})

// Initialize data and start server
async function startServer() {
  await initializeData()
  
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
    console.log(`📝 API endpoints:`)
    console.log(`   POST   /register`)
    console.log(`   POST   /login`)
    console.log(`   POST   /products`)
    console.log(`   GET    /products`)
    console.log(`   GET    /products/:id`)
    console.log(`   PUT    /products/:id`)
    console.log(`   DELETE /products/:id`)
    console.log(`   GET    /health`)
  })
}

startServer().catch(console.error)

