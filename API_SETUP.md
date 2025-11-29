# API Setup Guide

This guide will help you set up and use the REST API for the Agri-Connect application.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install both frontend and backend dependencies (Express, CORS).

### 2. Start the Server

In one terminal, start the API server:

```bash
npm run server
```

The server will run on `http://localhost:3001`

### 3. Start the Frontend

In another terminal, start the React app:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Configure API URL (Optional)

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3001
```

If not set, it defaults to `http://localhost:3001`

## API Endpoints

### User Management

#### POST /register
Register a new user.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "farmer"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "1234567890",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "farmer",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

#### POST /login
Login a user.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "1234567890",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "farmer",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### Product Management

#### POST /products
Create a new product.

**Request:**
```json
{
  "name": "Wheat",
  "description": "Fresh organic wheat",
  "price": 25.50,
  "quantity": 100,
  "unit": "kg",
  "farmerId": "1234567890",
  "category": "grains"
}
```

#### GET /products
Get all products (with optional query parameters).

**Query Parameters:**
- `farmerId` - Filter by farmer ID
- `category` - Filter by category
- `status` - Filter by status

**Example:** `GET /products?farmerId=123&category=grains`

#### GET /products/:id
Get a single product by ID.

#### PUT /products/:id
Update a product.

**Request:** (all fields optional)
```json
{
  "name": "Premium Wheat",
  "price": 30.00,
  "quantity": 150
}
```

#### DELETE /products/:id
Delete a product.

## Using the API in React

### Import the API functions

```javascript
import { 
  registerUser, 
  loginUser, 
  createProduct, 
  getProducts,
  updateProduct,
  deleteProduct 
} from './utils/api'
```

### Example: Register a User

```javascript
async function handleRegister() {
  try {
    const response = await registerUser({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'farmer'
    })
    console.log('User registered:', response.user)
  } catch (error) {
    console.error('Registration failed:', error.message)
  }
}
```

### Example: Login

```javascript
async function handleLogin() {
  try {
    const response = await loginUser('john@example.com', 'password123')
    console.log('Login successful:', response.user)
    // Store user data in state or context
  } catch (error) {
    console.error('Login failed:', error.message)
  }
}
```

### Example: Create Product

```javascript
async function handleCreateProduct() {
  try {
    const response = await createProduct({
      name: 'Wheat',
      price: 25.50,
      quantity: 100,
      unit: 'kg',
      farmerId: '1234567890',
      category: 'grains'
    })
    console.log('Product created:', response.product)
  } catch (error) {
    console.error('Create failed:', error.message)
  }
}
```

### Example: Get Products with Filters

```javascript
async function loadProducts() {
  try {
    // Get all products
    const allProducts = await getProducts()
    
    // Get products by farmer
    const farmerProducts = await getProducts({ farmerId: '1234567890' })
    
    // Get products by category
    const grainProducts = await getProducts({ category: 'grains' })
    
    // Get available products
    const availableProducts = await getProducts({ status: 'available' })
  } catch (error) {
    console.error('Failed to load products:', error.message)
  }
}
```

### Example: Update Product

```javascript
async function handleUpdateProduct(productId) {
  try {
    const response = await updateProduct(productId, {
      price: 30.00,
      quantity: 150
    })
    console.log('Product updated:', response.product)
  } catch (error) {
    console.error('Update failed:', error.message)
  }
}
```

### Example: Delete Product

```javascript
async function handleDeleteProduct(productId) {
  try {
    const response = await deleteProduct(productId)
    console.log('Product deleted:', response.product)
  } catch (error) {
    console.error('Delete failed:', error.message)
  }
}
```

## Data Storage

Data is stored in JSON files in `server/data/`:
- `users.json` - User data
- `products.json` - Product data

These files are automatically created when the server starts.

## Error Handling

All API errors follow this format:

```json
{
  "success": false,
  "message": "Error message"
}
```

Common HTTP status codes:
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (login failed)
- `404` - Not Found (resource doesn't exist)
- `409` - Conflict (user already exists)
- `500` - Internal Server Error

Always wrap API calls in try-catch blocks:

```javascript
try {
  const response = await getProducts()
  // Handle success
} catch (error) {
  // Handle error
  console.error(error.message)
}
```

## Testing the API

You can test the API using:

1. **Browser:** Visit `http://localhost:3001/health`
2. **Postman/Insomnia:** Import the endpoints
3. **curl:**
   ```bash
   curl http://localhost:3001/health
   ```

## Next Steps

1. Integrate the API into your React components
2. Add authentication tokens (JWT) for production
3. Add password hashing (bcrypt) for security
4. Add database (MongoDB, PostgreSQL) instead of JSON files
5. Add input validation and sanitization
6. Add rate limiting and security middleware

For more details, see `server/README.md`

