import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import '../styles/CaptchaForm.css'

export default function CaptchaForm({ navigateTo, onSuccess }) {
  const [captchaToken, setCaptchaToken] = useState(null)
  const [userInput, setUserInput] = useState('')
  const [question, setQuestion] = useState(generateCaptchaQuestion())
  const [attempts, setAttempts] = useState(0)

  function generateCaptchaQuestion() {
    const num1 = Math.floor(Math.random() * 10) + 1
    const num2 = Math.floor(Math.random() * 10) + 1
    const operation = ['+', '-', '*'][Math.floor(Math.random() * 3)]
    let answer
    if (operation === '+') answer = num1 + num2
    else if (operation === '-') answer = num1 - num2
    else answer = num1 * num2
    return { question: `${num1} ${operation} ${num2} = ?`, answer }
  }

  const handleVerify = () => {
    if (!userInput.trim()) {
      toast.error('Please enter your answer')
      return
    }

    if (parseInt(userInput) === question.answer) {
      setCaptchaToken('verified_token_' + Date.now())
      toast.success('✓ CAPTCHA verified successfully!')
      if (onSuccess) onSuccess()
      return
    }

    setAttempts(attempts + 1)
    if (attempts >= 2) {
      toast.error('Too many attempts. CAPTCHA reset.')
      setQuestion(generateCaptchaQuestion())
      setAttempts(0)
    } else {
      toast.error(`Incorrect. ${3 - attempts - 1} attempts remaining.`)
    }
    setUserInput('')
  }

  const handleRefresh = () => {
    setQuestion(generateCaptchaQuestion())
    setUserInput('')
    setCaptchaToken(null)
    setAttempts(0)
  }

  return (
    <div className="captcha-container">
      <Toaster position="top-right" />
      <div className="captcha-box">
        <h2>🔐 CAPTCHA Verification</h2>
        <p>Please solve the math problem to proceed:</p>

        <div className="captcha-question">
          <span className="question-text">{question.question}</span>
          <button type="button" onClick={handleRefresh} className="refresh-btn">
            🔄 New Question
          </button>
        </div>

        <input
          type="text"
          placeholder="Enter your answer"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleVerify()}
          className="captcha-input"
          disabled={captchaToken !== null}
        />

        {captchaToken && (
          <div className="captcha-success">
            ✓ CAPTCHA Verified
          </div>
        )}

        <button
          onClick={handleVerify}
          disabled={captchaToken !== null}
          className="verify-btn"
        >
          {captchaToken ? '✓ Verified' : 'Verify'}
        </button>

        <div className="captcha-note">
          For demo: Solve the math problem correctly to verify
        </div>
      </div>
    </div>
  )
}

export function CaptchaField({ onVerified }) {
  const [verified, setVerified] = useState(false)
  const [userInput, setUserInput] = useState('')
  const [question, setQuestion] = useState(generateCaptchaQuestion())

  function generateCaptchaQuestion() {
    const num1 = Math.floor(Math.random() * 10) + 1
    const num2 = Math.floor(Math.random() * 10) + 1
    const operation = ['+', '-'][Math.floor(Math.random() * 2)]
    let answer
    if (operation === '+') answer = num1 + num2
    else answer = num1 - num2
    return { question: `${num1} ${operation} ${num2}`, answer }
  }

  const handleVerify = () => {
    if (parseInt(userInput) === question.answer) {
      setVerified(true)
      toast.success('CAPTCHA verified')
      if (onVerified) onVerified(true)
    } else {
      toast.error('Incorrect answer. Try again.')
      setQuestion(generateCaptchaQuestion())
      setUserInput('')
    }
  }

  return (
    <div className="captcha-field">
      <Toaster position="top-right" />
      {!verified ? (
        <div>
          <label>🔐 Verify: {question.question} = ?</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Answer"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleVerify()}
              style={{ flex: 1 }}
            />
            <button onClick={handleVerify} style={{ padding: '8px 16px' }}>
              Verify
            </button>
          </div>
        </div>
      ) : (
        <div style={{ color: 'green', fontWeight: 'bold' }}>✓ Verified</div>
      )}
    </div>
  )
}
