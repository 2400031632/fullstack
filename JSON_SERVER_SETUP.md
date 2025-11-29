# JSON Server Setup Guide

This project uses JSON Server as a fake backend to provide REST APIs without writing server code.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install `json-server` along with other dependencies.

### 2. Start JSON Server

```bash
npm run server
```

The server will run on `http://localhost:5000`

### 3. Start React App

In a separate terminal:

```bash
npm run dev
```

Or run both together:

```bash
npm run dev:all
```

## Available Endpoints

JSON Server automatically creates REST endpoints for all resources in `db.json`:

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get single user
- `POST /users` - Create user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get single product
- `POST /products` - Create product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

**Query Parameters:**
- `GET /products?farmerId=1` - Filter by farmer
- `GET /products?category=grains` - Filter by category
- `GET /products?status=available` - Filter by status
- `GET /products?farmerId=1&category=grains` - Multiple filters

### Orders
- `GET /orders` - Get all orders
- `GET /orders/:id` - Get single order
- `POST /orders` - Create order
- `PUT /orders/:id` - Update order
- `DELETE /orders/:id` - Delete order

**Query Parameters:**
- `GET /orders?buyerId=4` - Filter by buyer
- `GET /orders?farmerId=1` - Filter by farmer
- `GET /orders?status=pending` - Filter by status

## Data Structure

The `db.json` file contains:

### Users
```json
{
  "id": "1",
  "name": "Raj Kumar",
  "email": "raj@farmer.com",
  "password": "password123",
  "role": "farmer",
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

### Products
```json
{
  "id": "1",
  "name": "Fresh Wheat",
  "description": "High quality organic wheat",
  "price": 25.50,
  "quantity": 100,
  "unit": "kg",
  "farmerId": "1",
  "category": "grains",
  "status": "available",
  "createdAt": "2025-01-10T00:00:00.000Z",
  "updatedAt": "2025-01-10T00:00:00.000Z"
}
```

### Orders
```json
{
  "id": "101",
  "buyerId": "4",
  "farmerId": "1",
  "productId": "1",
  "productName": "Fresh Wheat",
  "quantity": 20,
  "unit": "kg",
  "price": 25.50,
  "total": 510.00,
  "status": "pending",
  "createdAt": "2025-01-20T00:00:00.000Z",
  "updatedAt": "2025-01-20T00:00:00.000Z"
}
```

## Using the API in React

### Import API Functions

```javascript
import { 
  loginUser, 
  registerUser, 
  getProducts, 
  createProduct,
  getOrders 
} from '../utils/api'
```

### Example: Login

```javascript
const handleLogin = async (email, password) => {
  try {
    const response = await loginUser(email, password)
    console.log('Logged in:', response.user)
  } catch (error) {
    console.error('Login failed:', error.message)
  }
}
```

### Example: Get Products

```javascript
const loadProducts = async () => {
  try {
    // Get all products
    const response = await getProducts()
    console.log(response.products)
    
    // Get products by farmer
    const farmerProducts = await getProducts({ farmerId: '1' })
    
    // Get available products
    const available = await getProducts({ status: 'available' })
  } catch (error) {
    console.error(error)
  }
}
```

### Example: Create Product

```javascript
const handleCreate = async () => {
  try {
    const response = await createProduct({
      name: 'Wheat',
      price: 25.50,
      quantity: 100,
      unit: 'kg',
      farmerId: '1',
      category: 'grains'
    })
    console.log('Created:', response.product)
  } catch (error) {
    console.error(error)
  }
}
```

## Testing Endpoints

### Using Browser

Visit these URLs:
- `http://localhost:5000/users` - See all users
- `http://localhost:5000/products` - See all products
- `http://localhost:5000/orders` - See all orders
- `http://localhost:5000/products/1` - See product with ID 1
- `http://localhost:5000/products?farmerId=1` - Filter products

### Using curl

```bash
# Get all products
curl http://localhost:5000/products

# Get products by farmer
curl http://localhost:5000/products?farmerId=1

# Create a product
curl -X POST http://localhost:5000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","price":10,"quantity":50,"unit":"kg","farmerId":"1","category":"grains"}'

# Update a product
curl -X PUT http://localhost:5000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","price":15}'

# Delete a product
curl -X DELETE http://localhost:5000/products/1
```

## Features

✅ **Automatic REST API** - No server code needed
✅ **Query Parameters** - Filter, search, paginate
✅ **Relations** - Use `_embed` and `_expand` for relationships
✅ **Persistent Data** - Changes saved to `db.json`
✅ **Hot Reload** - Server restarts when `db.json` changes
✅ **CORS Enabled** - Works with React frontend

## Advanced Features

### Relationships

Get products with farmer details:
```
GET /products/1?_expand=user
```

Get orders with product details:
```
GET /orders?_expand=product
```

### Pagination

```
GET /products?_page=1&_limit=10
```

### Sorting

```
GET /products?_sort=price&_order=asc
```

### Full-text Search

```
GET /products?q=wheat
```

## Configuration

### Change Port

Edit `package.json`:
```json
"server": "json-server --watch db.json --port 5000"
```

### Custom Routes (Optional)

Create `routes.json`:
```json
{
  "/api/users": "/users",
  "/api/products": "/products"
}
```

Then run:
```bash
json-server --watch db.json --routes routes.json
```

## Troubleshooting

### Port Already in Use

If port 5000 is busy:
```bash
json-server --watch db.json --port 5001
```

### Data Not Persisting

- Check `db.json` file permissions
- Make sure file is writable
- Check console for errors

### CORS Issues

JSON Server has CORS enabled by default. If you still see issues:
- Check browser console
- Verify server is running
- Check API URL in `.env` file

## Default Test Users

You can use these credentials to test:

**Farmer:**
- Email: `raj@farmer.com`
- Password: `password123`

**Buyer:**
- Email: `john@buyer.com`
- Password: `password123`

**Admin:**
- Email: `admin@agri.com`
- Password: `admin123`

## Next Steps

1. ✅ Start JSON Server: `npm run server`
2. ✅ Test endpoints in browser
3. ✅ Use API functions in React components
4. ✅ Add more data to `db.json` as needed
5. ✅ Customize endpoints if needed

For more information, visit: https://github.com/typicode/json-server

