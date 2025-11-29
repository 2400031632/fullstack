import React, { useState, useEffect } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import '../styles/ChatSystem.css'

export default function ChatSystem({ currentUser = 'buyer@demo.com' }) {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: 'Support Team',
      avatar: '🤖',
      messages: [
        { from: 'support', text: 'Hello! How can we help you today?', time: '10:30 AM' }
      ],
      unread: 0
    },
    {
      id: 2,
      name: 'Farmer (Raj)',
      avatar: '🚜',
      messages: [
        { from: 'farmer', text: 'Hi, your order is being prepared!', time: '9:15 AM' }
      ],
      unread: 1
    },
    {
      id: 3,
      name: 'Delivery Partner',
      avatar: '🚚',
      messages: [
        { from: 'delivery', text: 'I am 5 minutes away', time: '11:00 AM' }
      ],
      unread: 0
    }
  ])

  const [activeChat, setActiveChat] = useState(0)
  const [messageInput, setMessageInput] = useState('')

  const handleSendMessage = () => {
    if (!messageInput.trim()) return

    const newConversations = [...conversations]
    newConversations[activeChat].messages.push({
      from: 'user',
      text: messageInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })

    // Auto-reply after 1 second
    setTimeout(() => {
      const replies = [
        'Thanks for your message! We\'ll get back to you soon.',
        'Got it! Let me check that for you.',
        'That sounds great! Is there anything else?',
        'We appreciate your feedback!'
      ]
      const randomReply = replies[Math.floor(Math.random() * replies.length)]

      newConversations[activeChat].messages.push({
        from: 'other',
        text: randomReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      })
      setConversations(newConversations)
    }, 1000)

    setConversations(newConversations)
    setMessageInput('')
  }

  const active = conversations[activeChat]

  return (
    <div className="chat-system">
      <Toaster position="top-right" />
      <div className="chat-container">
        <div className="chat-sidebar">
          <h2>💬 Messages</h2>
          <div className="conversations-list">
            {conversations.map((conv, idx) => (
              <div
                key={conv.id}
                className={`conversation-item ${idx === activeChat ? 'active' : ''}`}
                onClick={() => setActiveChat(idx)}
              >
                <span className="conv-avatar">{conv.avatar}</span>
                <div className="conv-info">
                  <p className="conv-name">{conv.name}</p>
                  <p className="conv-preview">
                    {conv.messages[conv.messages.length - 1]?.text || 'Start a conversation'}
                  </p>
                </div>
                {conv.unread > 0 && <span className="unread-badge">{conv.unread}</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="chat-main">
          <div className="chat-header">
            <span className="chat-avatar">{active?.avatar}</span>
            <div>
              <h3>{active?.name}</h3>
              <p>Active now</p>
            </div>
          </div>

          <div className="messages-container">
            {active?.messages.map((msg, idx) => (
              <div
                key={idx}
                className={`message ${msg.from === 'user' ? 'user-message' : 'other-message'}`}
              >
                <p>{msg.text}</p>
                <span className="msg-time">{msg.time}</span>
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Type your message..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button onClick={handleSendMessage}>📤 Send</button>
          </div>
        </div>
      </div>
    </div>
  )
}
