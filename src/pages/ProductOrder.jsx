import { useEffect, useState } from 'react'
import '../styles/OrderPages.css'

export default function ProductOrder({ navigateTo }) {
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [discountCode, setDiscountCode] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('selectedProduct')
      if (raw) {
        setProduct(JSON.parse(raw))
      } else {
        // No product selected, go back to buyer dashboard
        navigateTo('buyerDashboard')
      }
    } catch (e) {
      navigateTo('buyerDashboard')
    }
  }, [])

  if (!product) return null

  const validateDiscountCode = (code, qty, subtotal) => {
    if (!code) return { valid: false, amount: 0, message: 'No code applied' }
    // Rules:
    // SAVE10 => 10% off total (always valid)
    // FARM5 => ₹5 off per unit (always valid)
    // WELCOME50 => flat ₹50 off for orders >= ₹300
    const c = code.trim().toUpperCase()
    if (c === 'SAVE10') {
      const amount = subtotal * 0.10
      return { valid: true, amount, message: 'SAVE10 applied: 10% off' }
    }
    if (c === 'FARM5') {
      const amount = 5 * qty
      return { valid: true, amount, message: `FARM5 applied: ₹5 off per unit (₹${amount.toFixed(2)})` }
    }
    if (c === 'WELCOME50') {
      if (subtotal >= 300) {
        return { valid: true, amount: 50, message: 'WELCOME50 applied: ₹50 off' }
      }
      return { valid: false, amount: 0, message: 'WELCOME50 requires subtotal >= ₹300' }
    }
    return { valid: false, amount: 0, message: 'Invalid code' }
  }

  const subtotal = product.price * quantity
  const validation = validateDiscountCode(discountCode, quantity, subtotal)
  const discount = validation.amount || 0
  const total = Math.max(0, subtotal - discount)

  const addToCart = () => {
    try {
      const raw = localStorage.getItem('cart')
      const cart = raw ? JSON.parse(raw) : []

      const existing = cart.find(i => i.id === product.id && i.discountCode === discountCode)
      if (existing) {
        existing.quantity = existing.quantity + quantity
        existing.subtotal = (existing.price * existing.quantity) - (existing.discount || 0)
      } else {
        const item = {
          id: product.id,
          name: product.name,
          farmer: product.farmer,
          unit: product.unit,
          price: product.price,
          quantity,
          discountCode,
          discount: Number(discount.toFixed(2)),
          subtotal: Number(total.toFixed(2))
        }
        cart.push(item)
      }

      localStorage.setItem('cart', JSON.stringify(cart))
      // Tell buyer dashboard to open cart tab
      sessionStorage.setItem('openCartTab', 'true')
      // Cleanup selectedProduct
      sessionStorage.removeItem('selectedProduct')
      navigateTo('buyerDashboard')
    } catch (e) {
      setError('Failed to add to cart')
    }
  }

  return (
    <div className="product-order-page" style={{ padding: 20 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Order: {product.name}</h2>
        <button onClick={() => navigateTo('buyerDashboard')} className="logout-btn">Back</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 20 }}>
        <div>
          <p><strong>Farmer:</strong> {product.farmer}</p>
          <p><strong>Price:</strong> ₹{product.price}{product.unit}</p>
          <p><strong>Available:</strong> {product.available ? 'Yes' : 'No'}</p>
        </div>

        <div>
          <label>Quantity</label>
          <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />

          <label style={{ display: 'block', marginTop: 10 }}>Discount Code</label>
          <input value={discountCode} onChange={(e) => setDiscountCode(e.target.value.trim().toUpperCase())} placeholder="e.g. SAVE10 or FARM5" />

          <div style={{ marginTop: 12 }}>
            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p>Discount: -₹{discount.toFixed(2)}</p>
            <p><strong>Total: ₹{total.toFixed(2)}</strong></p>
            <p className={validation.valid ? 'code-valid' : 'code-invalid'} style={{ marginTop: 6 }}>{validation.message}</p>
            <div style={{ marginTop: 8, fontSize: '0.95rem', color: '#6b6b6b' }}>
              <strong>Available codes:</strong>
              <ul style={{ marginTop: 6 }}>
                <li><strong>SAVE10</strong> — 10% off</li>
                <li><strong>FARM5</strong> — ₹5 off per unit</li>
                <li><strong>WELCOME50</strong> — ₹50 off for orders ≥ ₹300</li>
              </ul>
            </div>
          </div>

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <div style={{ marginTop: 12 }}>
            <button onClick={addToCart} className="add-to-cart-btn" disabled={!product.available}>
              Add to Cart
            </button>
            <button onClick={() => { sessionStorage.removeItem('selectedProduct'); navigateTo('buyerDashboard') }} style={{ marginLeft: 8 }}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
