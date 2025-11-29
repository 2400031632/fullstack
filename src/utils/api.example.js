/**
 * Example usage of the API utilities
 * 
 * This file shows how to use the API functions in React components
 */

import { 
  registerUser, 
  loginUser, 
  createProduct, 
  getProducts, 
  getProduct, 
  updateProduct, 
  deleteProduct 
} from './api'

// ==================== USER EXAMPLES ====================

// Example: Register a new user
async function exampleRegister() {
  try {
    const response = await registerUser({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'farmer'
    })
    
    console.log('Registration successful:', response.user)
    return response.user
  } catch (error) {
    console.error('Registration failed:', error.message)
  }
}

// Example: Login
async function exampleLogin() {
  try {
    const response = await loginUser('john@example.com', 'password123')
    
    console.log('Login successful:', response.user)
    return response.user
  } catch (error) {
    console.error('Login failed:', error.message)
  }
}

// ==================== PRODUCT EXAMPLES ====================

// Example: Create a product
async function exampleCreateProduct() {
  try {
    const response = await createProduct({
      name: 'Wheat',
      description: 'Fresh organic wheat',
      price: 25.50,
      quantity: 100,
      unit: 'kg',
      farmerId: '1234567890',
      category: 'grains'
    })
    
    console.log('Product created:', response.product)
    return response.product
  } catch (error) {
    console.error('Create product failed:', error.message)
  }
}

// Example: Get all products
async function exampleGetAllProducts() {
  try {
    const response = await getProducts()
    console.log('All products:', response.products)
    return response.products
  } catch (error) {
    console.error('Get products failed:', error.message)
  }
}

// Example: Get products with filters
async function exampleGetFilteredProducts() {
  try {
    // Get products by farmer
    const farmerProducts = await getProducts({ farmerId: '1234567890' })
    console.log('Farmer products:', farmerProducts.products)
    
    // Get products by category
    const grainProducts = await getProducts({ category: 'grains' })
    console.log('Grain products:', grainProducts.products)
    
    // Get available products
    const availableProducts = await getProducts({ status: 'available' })
    console.log('Available products:', availableProducts.products)
  } catch (error) {
    console.error('Get filtered products failed:', error.message)
  }
}

// Example: Get a single product
async function exampleGetProduct() {
  try {
    const response = await getProduct('1234567891')
    console.log('Product:', response.product)
    return response.product
  } catch (error) {
    console.error('Get product failed:', error.message)
  }
}

// Example: Update a product
async function exampleUpdateProduct() {
  try {
    const response = await updateProduct('1234567891', {
      price: 30.00,
      quantity: 150,
      description: 'Updated description'
    })
    
    console.log('Product updated:', response.product)
    return response.product
  } catch (error) {
    console.error('Update product failed:', error.message)
  }
}

// Example: Delete a product
async function exampleDeleteProduct() {
  try {
    const response = await deleteProduct('1234567891')
    console.log('Product deleted:', response.product)
    return response.product
  } catch (error) {
    console.error('Delete product failed:', error.message)
  }
}

// ==================== REACT COMPONENT EXAMPLE ====================

/*
import { useState, useEffect } from 'react'
import { getProducts, createProduct } from '../utils/api'

function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [])

  async function loadProducts() {
    try {
      setLoading(true)
      const response = await getProducts()
      setProducts(response.products)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleCreateProduct(productData) {
    try {
      const response = await createProduct(productData)
      setProducts([...products, response.product])
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}/{product.unit}</p>
          <p>Quantity: {product.quantity}</p>
        </div>
      ))}
    </div>
  )
}
*/

