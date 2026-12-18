import { useState } from 'react'
import { content } from '../content'

const STORAGE_KEY = 'mukjjippa-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readStoredEmails() {
  try {
    const storedEmails = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(storedEmails) ? storedEmails : []
  } catch {
    return []
  }
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [storedEmails, setStoredEmails] = useState(readStoredEmails)
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      return
    }

    if (!storedEmails.includes(normalizedEmail)) {
      const nextEmails = [...storedEmails, normalizedEmail]

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      } catch {
        // 저장이 실패해도 페이지는 정상적으로 동작합니다.
      }

      setStoredEmails(nextEmails)
    }

    setEmail('')
    setMessage(content.waitlist.done)
  }

  return (
    <section className="section waitlist-section" id="waitlist">
      <div className="waitlist-copy">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>
          {content.waitlist.title.split('\n').map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <p>{content.waitlist.description}</p>
      </div>

      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
        <div className="waitlist-fields">
          <input
            id="waitlist-email"
            type="email"
            value={email}
            placeholder={content.waitlist.emailPlaceholder}
            onChange={(event) => setEmail(event.target.value)}
            aria-describedby="waitlist-message"
          />
          <button type="submit">{content.waitlist.submit}</button>
        </div>
        <p
          className="waitlist-message"
          id="waitlist-message"
          aria-live="polite"
        >
          {message}
        </p>
        <p className="waitlist-count">
          {content.waitlist.count.replace('{count}', storedEmails.length)}
        </p>
      </form>
    </section>
  )
}

export default Waitlist
