# API Integration Locations

This document shows exactly where the APIs have been integrated in your application.

## ✅ Integrated Components

### 1. **LoginPage.jsx** (`src/pages/LoginPage.jsx`)

**Integrated API:** `loginUser()`

**Location:**
- Line 2: `import { loginUser } from '../utils/api'`
- Lines 19-44: `handleSubmit` function now uses `loginUser()` API

**What it does:**
- Calls the API to authenticate users
- Falls back to demo mode if API server is not running
- Shows error messages if login fails
- Validates user role matches selected role

**Code snippet:**
```javascript
const response = await loginUser(email, password)
if (response.user.role !== selectedRole) {
  setApiError(`Please login as ${response.user.role}`)
  return
}
handleLogin(response.user.role, response.user)
```

---

### 2. **FarmerDashboard.jsx** (`src/pages/FarmerDashboard.jsx`)

**Integrated APIs:** 
- `getProducts()` - Load products
- `createProduct()` - Create new product
- `deleteProduct()` - Delete product

**Location:**
- Line 2: `import { getProducts, createProduct, updateProduct, deleteProduct } from '../utils/api'`
- Lines 18-50: `loadProducts()` function loads products from API
- Lines 52-95: `addProduct()` function creates products via API
- Lines 97-107: `handleDeleteProduct()` function deletes products via API

**What it does:**
- Loads farmer's products from API on component mount
- Creates new products via API when form is submitted
- Deletes products via API with confirmation
- Falls back to demo data if API is unavailable

**Code snippets:**
```javascript
// Load products
const response = await getProducts({ farmerId: userData.id })
setProducts(response.products || [])

// Create product
const response = await createProduct(productData)
setProducts([...products, response.product])

// Delete product
await deleteProduct(productId)
setProducts(products.filter(p => p.id !== productId))
```

---

### 3. **BuyerDashboard.jsx** (`src/pages/BuyerDashboard.jsx`)

**Integrated API:** `getProducts()`

**Location:**
- Line 2: `import { getProducts } from '../utils/api'`
- Lines 30-60: `loadProducts()` function loads products from API
- Line 28: `useEffect` hook calls `loadProducts()` on mount

**What it does:**
- Loads all available products from API
- Filters products by status (available)
- Transforms API response to match component format
- Falls back to demo data if API is unavailable
- Includes refresh button to reload products

**Code snippet:**
```javascript
const response = await getProducts({ status: 'available' })
const transformedProducts = response.products.map(product => ({
  id: product.id,
  name: product.name,
  price: product.price,
  // ... transform to component format
}))
setProducts(transformedProducts)
```

---

## 📁 API Utility File

### **api.js** (`src/utils/api.js`)

**Location:** All API functions are defined here

**Available Functions:**
1. `registerUser(userData)` - User registration
2. `loginUser(email, password)` - User login
3. `createProduct(productData)` - Create product
4. `getProducts(filters)` - Get products (with filters)
5. `getProduct(id)` - Get single product
6. `updateProduct(id, updates)` - Update product
7. `deleteProduct(id)` - Delete product
8. `healthCheck()` - Check API health

**Base URL:** `http://localhost:3001` (configurable via `.env`)

---

## 🔧 Example Component

### **ApiExample.jsx** (`src/components/ApiExample.jsx`)

**Purpose:** Interactive demo of all API functions

**Location:** Not integrated into main app, but available for testing

**Usage:** Import and add to routes to test all APIs interactively

---

## 📊 Integration Summary

| Component | APIs Used | Status |
|-----------|----------|--------|
| LoginPage | `loginUser()` | ✅ Integrated |
| FarmerDashboard | `getProducts()`, `createProduct()`, `deleteProduct()` | ✅ Integrated |
| BuyerDashboard | `getProducts()` | ✅ Integrated |
| AdminDashboard | None yet | ⏳ Not integrated |
| ProductOrder | None yet | ⏳ Not integrated |
| CheckoutPage | None yet | ⏳ Not integrated |

---

## 🚀 How to Use

### 1. Start the API Server
```bash
npm run server
```

### 2. The APIs will automatically:
- ✅ Load data when components mount
- ✅ Create/update/delete when forms are submitted
- ✅ Fall back to demo data if server is not running
- ✅ Show error messages if API calls fail

### 3. Test the Integration

**Login:**
1. Start server: `npm run server`
2. Register a user via API (or use existing)
3. Login with email/password
4. Should authenticate via API

**Farmer Dashboard:**
1. Login as farmer
2. Go to "My Products" tab
3. Click "Add Product"
4. Fill form and submit
5. Product should be created via API

**Buyer Dashboard:**
1. Login as buyer
2. Go to "Browse Products" tab
3. Products should load from API
4. Click "Refresh" to reload

---

## 🔍 How to Verify Integration

### Check Network Tab
1. Open browser DevTools (F12)
2. Go to Network tab
3. Perform actions (login, create product, etc.)
4. You should see API calls to `http://localhost:3001`

### Check Console
- Success: No errors, data loads
- API Error: Warning message, falls back to demo data
- Server Down: Error message shown to user

---

## 📝 Notes

1. **Fallback Behavior:** All components gracefully fall back to demo data if API is unavailable
2. **Error Handling:** All API calls are wrapped in try-catch with user-friendly error messages
3. **Loading States:** Components show loading indicators while fetching data
4. **Data Transformation:** API responses are transformed to match component data structures

---

## 🎯 Next Steps (Optional)

You can further integrate:
- [ ] Registration form using `registerUser()`
- [ ] Product update functionality using `updateProduct()`
- [ ] Order management APIs (when available)
- [ ] User profile management
- [ ] Real-time updates with polling or WebSockets

---

## 🐛 Troubleshooting

**Issue:** APIs not working
- ✅ Check server is running: `npm run server`
- ✅ Check server URL in `.env` file
- ✅ Check browser console for errors
- ✅ Check Network tab for failed requests

**Issue:** Data not loading
- ✅ Verify API server is running
- ✅ Check user ID exists (for farmer products)
- ✅ Check browser console for error messages

**Issue:** CORS errors
- ✅ Make sure server is running on port 3001
- ✅ Check CORS is enabled in `server/index.js`

