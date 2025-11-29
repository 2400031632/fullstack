# REST API Server

Simple REST API server for Agri-Connect application.

## Installation

Install dependencies:
```bash
npm install
```

## Running the Server

Start the server:
```bash
npm run server
```

The server will run on `http://localhost:3001`

## API Endpoints

### User Management

#### POST /register
Register a new user.

**Request Body:**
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

**Request Body:**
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

**Request Body:**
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

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "product": {
    "id": "1234567891",
    "name": "Wheat",
    "description": "Fresh organic wheat",
    "price": 25.50,
    "quantity": 100,
    "unit": "kg",
    "farmerId": "1234567890",
    "category": "grains",
    "status": "available",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

#### GET /products
Get all products (with optional query parameters).

**Query Parameters:**
- `farmerId` - Filter by farmer ID
- `category` - Filter by category
- `status` - Filter by status (available, sold-out, etc.)

**Example:** `GET /products?farmerId=1234567890&category=grains`

**Response:**
```json
{
  "success": true,
  "count": 2,
  "products": [
    {
      "id": "1234567891",
      "name": "Wheat",
      "price": 25.50,
      "quantity": 100,
      ...
    }
  ]
}
```

#### GET /products/:id
Get a single product by ID.

**Response:**
```json
{
  "success": true,
  "product": {
    "id": "1234567891",
    "name": "Wheat",
    ...
  }
}
```

#### PUT /products/:id
Update a product.

**Request Body:** (all fields optional)
```json
{
  "name": "Premium Wheat",
  "price": 30.00,
  "quantity": 150
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "product": {
    "id": "1234567891",
    "name": "Premium Wheat",
    "price": 30.00,
    "quantity": 150,
    ...
  }
}
```

#### DELETE /products/:id
Delete a product.

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "product": {
    "id": "1234567891",
    ...
  }
}
```

### Health Check

#### GET /health
Check if the API is running.

**Response:**
```json
{
  "success": true,
  "message": "API is running",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

## Data Storage

Data is stored in JSON files in the `server/data/` directory:
- `users.json` - User data
- `products.json` - Product data

## Error Responses

All errors follow this format:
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

