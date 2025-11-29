import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast, { Toaster } from 'react-hot-toast'
import '../styles/PaymentPage.css'

export default function PaymentPage({ navigateTo, cart = [] }) {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [processing, setProcessing] = useState(false)

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const onSubmit = async (data) => {
    setProcessing(true)
    try {
      // Simulate payment gateway integration
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      if (paymentMethod === 'card') {
        const last4 = data.cardNumber.slice(-4)
        toast.success(`Payment of ₹${cartTotal.toFixed(2)} processed on card ending ${last4}`)
      } else if (paymentMethod === 'upi') {
        toast.success(`UPI payment of ₹${cartTotal.toFixed(2)} successful via ${data.upiId}`)
      } else if (paymentMethod === 'wallet') {
        toast.success(`Wallet payment of ₹${cartTotal.toFixed(2)} completed`)
      }

      // Save order
      const orders = JSON.parse(localStorage.getItem('orders') || '[]')
      orders.push({
        id: `ORD-${Date.now()}`,
        items: cart,
        total: cartTotal,
        paymentMethod,
        date: new Date().toISOString(),
        status: 'paid'
      })
      localStorage.setItem('orders', JSON.stringify(orders))

      setTimeout(() => navigateTo('buyer'), 1500)
    } catch (error) {
      toast.error('Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="payment-page">
      <Toaster position="top-right" />
      <button className="back-btn" onClick={() => navigateTo('buyer')}>← Back</button>

      <div className="payment-container">
        <h1>💳 Secure Payment</h1>

        <div className="order-summary">
          <h3>Order Summary</h3>
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cart.map((item, idx) => (
                <div key={idx} className="summary-item">
                  <span>{item.name} × {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="summary-total">
                <strong>Total:</strong>
                <strong>₹{cartTotal.toFixed(2)}</strong>
              </div>
            </>
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="payment-form">
          <div className="payment-methods">
            <label>
              <input
                type="radio"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              💳 Credit/Debit Card
            </label>
            <label>
              <input
                type="radio"
                value="upi"
                checked={paymentMethod === 'upi'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              📱 UPI
            </label>
            <label>
              <input
                type="radio"
                value="wallet"
                checked={paymentMethod === 'wallet'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              💰 Digital Wallet
            </label>
          </div>

          {paymentMethod === 'card' && (
            <>
              <input
                type="text"
                placeholder="Cardholder Name"
                {...register('cardName', { required: 'Name is required' })}
              />
              {errors.cardName && <span className="error">{errors.cardName.message}</span>}

              <input
                type="text"
                placeholder="Card Number (e.g., 4532123456789010)"
                {...register('cardNumber', { 
                  required: 'Card number is required',
                  minLength: { value: 13, message: 'Valid card number required' }
                })}
              />
              {errors.cardNumber && <span className="error">{errors.cardNumber.message}</span>}

              <div className="card-row">
                <input
                  type="text"
                  placeholder="MM/YY"
                  {...register('expiry', { required: 'Expiry required' })}
                />
                <input
                  type="text"
                  placeholder="CVV"
                  maxLength="3"
                  {...register('cvv', { required: 'CVV required', minLength: { value: 3, message: 'Valid CVV required' } })}
                />
              </div>
            </>
          )}

          {paymentMethod === 'upi' && (
            <input
              type="email"
              placeholder="UPI ID (e.g., yourname@upi)"
              {...register('upiId', { required: 'UPI ID is required', pattern: { value: /.+@upi|.+@okhdfcbank|.+@okaxis|.+@oksbi/, message: 'Valid UPI ID required' } })}
            />
          )}

          {paymentMethod === 'wallet' && (
            <input
              type="text"
              placeholder="Wallet ID or Phone Number"
              {...register('walletId', { required: 'Wallet ID is required' })}
            />
          )}

          <button type="submit" disabled={processing} className="pay-btn">
            {processing ? '⏳ Processing...' : `Pay ₹${cartTotal.toFixed(2)}`}
          </button>
        </form>

        <div className="payment-note">
          ✓ This is a demo payment gateway. Your data is not stored on any real server.
        </div>
      </div>
    </div>
  )
}
