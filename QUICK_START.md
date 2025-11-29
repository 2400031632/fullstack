# Quick Start Guide - JSON Server

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
npm install
```

This installs `json-server` and all other dependencies.

### Step 2: Start JSON Server

```bash
npm run server
```

The server will start on `http://localhost:5000`

You should see:
```
\{^_^}/ hi!

Loading db.json
Done

Resources
http://localhost:5000/users
http://localhost:5000/products
http://localhost:5000/orders

Home
http://localhost:5000
```

### Step 3: Start React App

In a **new terminal window**:

```bash
npm run dev
```

Or run both together:

```bash
npm run dev:all
```

## ✅ Test It Works

1. **Open browser:** `http://localhost:5000/products`
   - You should see JSON data with products

2. **Login to your app:**
   - Use: `raj@farmer.com` / `password123` (farmer)
   - Or: `john@buyer.com` / `password123` (buyer)

3. **Check Network tab:**
   - Open DevTools (F12) → Network
   - Login or load products
   - You should see API calls to `localhost:5000`

## 📝 Available Endpoints

- `GET /users` - All users
- `GET /products` - All products  
- `GET /orders` - All orders
- `GET /products?farmerId=1` - Filter products
- `POST /products` - Create product
- `PUT /products/1` - Update product
- `DELETE /products/1` - Delete product

## 🎯 Default Test Accounts

**Farmer:**
- Email: `raj@farmer.com`
- Password: `password123`

**Buyer:**
- Email: `john@buyer.com`
- Password: `password123`

**Admin:**
- Email: `admin@agri.com`
- Password: `admin123`

## 📚 More Info

See `JSON_SERVER_SETUP.md` for detailed documentation.

