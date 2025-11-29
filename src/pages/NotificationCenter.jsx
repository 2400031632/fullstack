import React, { useState, useEffect } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import '../styles/NotificationCenter.css'

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'order',
      title: '✓ Order Confirmed',
      message: 'Your order #ORD-123456 has been confirmed',
      time: '2 minutes ago',
      read: false
    },
    {
      id: 2,
      type: 'payment',
      title: '💳 Payment Received',
      message: 'Payment of ₹2,450 received successfully',
      time: '5 minutes ago',
      read: false
    },
    {
      id: 3,
      type: 'delivery',
      title: '🚚 Out for Delivery',
      message: 'Your order is out for delivery',
      time: '1 hour ago',
      read: true
    },
    {
      id: 4,
      type: 'promo',
      title: '🎉 Special Offer',
      message: 'Get 20% off on Fresh Vegetables this week',
      time: '3 hours ago',
      read: true
    },
    {
      id: 5,
      type: 'alert',
      title: '⚠️ Stock Alert',
      message: 'Fresh Tomatoes back in stock',
      time: '5 hours ago',
      read: true
    }
  ])

  const [showNotifications, setShowNotifications] = useState(false)
  const [filter, setFilter] = useState('all')

  const unreadCount = notifications.filter(n => !n.read).length

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
    toast.success('All notifications marked as read')
  }

  const handleDelete = (id) => {
    setNotifications(notifications.filter(n => n.id !== id))
    toast.success('Notification deleted')
  }

  const handleClearAll = () => {
    setNotifications([])
    toast.success('All notifications cleared')
  }

  const filteredNotifications = filter === 'all'
    ? notifications
    : notifications.filter(n => n.type === filter)

  const getNotificationIcon = (type) => {
    const icons = {
      order: '📦',
      payment: '💳',
      delivery: '🚚',
      promo: '🎉',
      alert: '⚠️'
    }
    return icons[type] || '📢'
  }

  return (
    <div className="notification-center">
      <Toaster position="top-right" />

      <div className="notification-button">
        <button onClick={() => setShowNotifications(!showNotifications)}>
          🔔 Notifications
          {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
        </button>
      </div>

      {showNotifications && (
        <div className="notification-panel">
          <div className="panel-header">
            <h3>🔔 Notifications</h3>
            <div className="header-actions">
              <button onClick={handleMarkAllAsRead} className="action-btn">
                Mark all as read
              </button>
              <button onClick={handleClearAll} className="action-btn danger">
                Clear all
              </button>
            </div>
          </div>

          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-tab ${filter === 'order' ? 'active' : ''}`}
              onClick={() => setFilter('order')}
            >
              Orders
            </button>
            <button
              className={`filter-tab ${filter === 'payment' ? 'active' : ''}`}
              onClick={() => setFilter('payment')}
            >
              Payments
            </button>
            <button
              className={`filter-tab ${filter === 'delivery' ? 'active' : ''}`}
              onClick={() => setFilter('delivery')}
            >
              Delivery
            </button>
            <button
              className={`filter-tab ${filter === 'promo' ? 'active' : ''}`}
              onClick={() => setFilter('promo')}
            >
              Promos
            </button>
          </div>

          <div className="notifications-list">
            {filteredNotifications.length === 0 ? (
              <div className="empty-state">
                <p>No notifications</p>
              </div>
            ) : (
              filteredNotifications.map(notif => (
                <div
                  key={notif.id}
                  className={`notification-item ${notif.read ? 'read' : 'unread'}`}
                  onClick={() => handleMarkAsRead(notif.id)}
                >
                  <div className="notif-icon">
                    {getNotificationIcon(notif.type)}
                  </div>
                  <div className="notif-content">
                    <h4>{notif.title}</h4>
                    <p>{notif.message}</p>
                    <span className="notif-time">{notif.time}</span>
                  </div>
                  <button
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(notif.id)
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
