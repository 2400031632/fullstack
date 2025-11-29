import { useEffect, useState } from 'react'
import '../styles/OrderPages.css'

export default function CheckoutPage({ navigateTo, userData }) {
  const [cart, setCart] = useState([])
  const [error, setError] = useState(null)
  const [discountCode, setDiscountCode] = useState('')
  const [placing, setPlacing] = useState(false)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('cart') || localStorage.getItem('cart')
      setCart(raw ? JSON.parse(raw) : [])
    } catch (e) {
      setCart([])
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cart))
    } catch (e) {}
  }, [cart])

  const removeItem = (id) => {
    setCart(cart.filter(i => i.id !== id))
  }

  const subtotal = cart.reduce((s, i) => s + (Number(i.subtotal) || (i.price * i.quantity)), 0)

  const computeOverallDiscount = () => {
    // Support codes here:
    // AGRI20 => 20% off if subtotal >= 500
    // BULK50 => flat ₹50 off if subtotal >= 250
    // default => none
    const code = discountCode.trim().toUpperCase()
    if (code === 'AGRI20') {
      if (subtotal >= 500) return subtotal * 0.20
      return 0
    }
    if (code === 'BULK50') {
      if (subtotal >= 250) return 50
      return 0
    }
    return 0
  }

  const overallDiscount = computeOverallDiscount()
  const shipping = cart.length > 0 ? 5 : 0
  const total = Math.max(0, subtotal - overallDiscount + shipping)

  const validateOverallCode = (code) => {
    const c = code.trim().toUpperCase()
    if (!c) return { valid: false, message: 'No code applied' }
    if (c === 'AGRI20') {
      if (subtotal >= 500) return { valid: true, message: 'AGRI20 applied: 20% off' }
      return { valid: false, message: 'AGRI20 requires subtotal ≥ ₹500' }
    }
    if (c === 'BULK50') {
      if (subtotal >= 250) return { valid: true, message: 'BULK50 applied: ₹50 off' }
      return { valid: false, message: 'BULK50 requires subtotal ≥ ₹250' }
    }
    return { valid: false, message: 'Invalid code' }
  }
  const overallValidation = validateOverallCode(discountCode)

  const placeOrder = () => {
    if (cart.length === 0) {
      setError('Cart is empty')
      return
    }
    setPlacing(true)
    try {
      const rawOrders = localStorage.getItem('orders')
      const orders = rawOrders ? JSON.parse(rawOrders) : []
      const newOrder = {
        id: Math.max(0, ...orders.map(o => o.id || 0)) + 1,
        items: cart,
        subtotal: Number(subtotal.toFixed(2)),
        discount: Number(overallDiscount.toFixed(2)),
        shipping: Number(shipping.toFixed(2)),
        total: Number(total.toFixed(2)),
        status: 'Pending',
        user: userData?.email || 'guest',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      }
      orders.unshift(newOrder)
      localStorage.setItem('orders', JSON.stringify(orders))
      // Clear cart
      setCart([])
      localStorage.removeItem('cart')
      sessionStorage.removeItem('cart')
      sessionStorage.removeItem('openCartTab')
      alert('Order placed successfully! Order ID: #' + newOrder.id)
      navigateTo('buyerDashboard')
    } catch (e) {
      setError('Failed to place order')
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h2>Checkout</h2>
        <button onClick={() => navigateTo('buyerDashboard')} className="logout-btn">Back</button>
      </header>

      {cart.length === 0 ? (
        <div style={{ marginTop: 20 }}>
          <p>Your cart is empty.</p>
          <button onClick={() => navigateTo('buyerDashboard')}>Continue Shopping</button>
        </div>
      ) : (
        <div style={{ marginTop: 20 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>Product</th>
                <th style={{ borderBottom: '1px solid #ddd' }}>Qty</th>
                <th style={{ borderBottom: '1px solid #ddd' }}>Price</th>
                <th style={{ borderBottom: '1px solid #ddd' }}>Discount</th>
                <th style={{ borderBottom: '1px solid #ddd' }}>Subtotal</th>
                <th style={{ borderBottom: '1px solid #ddd' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td style={{ textAlign: 'center' }}>{item.quantity}</td>
                  <td style={{ textAlign: 'center' }}>₹{item.price}</td>
                  <td style={{ textAlign: 'center' }}>₹{(item.discount || 0).toFixed(2)}</td>
                  <td style={{ textAlign: 'center' }}>₹{(item.subtotal || (item.price * item.quantity)).toFixed(2)}</td>
                  <td style={{ textAlign: 'center' }}>
                    <button onClick={() => removeItem(item.id)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 16, maxWidth: 480 }}>
            <label>Overall Discount Code</label>
            <input value={discountCode} onChange={(e) => setDiscountCode(e.target.value.trim().toUpperCase())} placeholder="AGRI20" />

            <div style={{ marginTop: 12 }}>
              <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
              <p>Overall Discount: -₹{overallDiscount.toFixed(2)}</p>
              <p>Shipping: ₹{shipping.toFixed(2)}</p>
              <h3>Total: ₹{total.toFixed(2)}</h3>

              <p className={overallValidation.valid ? 'code-valid' : 'code-invalid'}>{overallValidation.message}</p>

              {error && <p style={{ color: 'red' }}>{error}</p>}

              <button onClick={placeOrder} disabled={placing} style={{ marginTop: 8 }}>
                {placing ? 'Placing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
