import { useState } from 'react'
import Window from './Window.jsx'
import { links } from '../data.js'
import { FORMSPREE_FORM_ID, NOTE_COOLDOWN_MS } from '../config.js'
import '../styles/contact.css'

const EMAIL_RE = /^\S+@\S+\.\S+$/
const LAST_SENT_KEY = 'note-last-sent'
const live = Boolean(FORMSPREE_FORM_ID)

const lastSent = () => Number(localStorage.getItem(LAST_SENT_KEY)) || 0

function Tape() {
  return (
    <>
      <span className="tape tape--pink note__tape note__tape--a" aria-hidden="true" />
      <span className="tape tape--teal note__tape note__tape--b" aria-hidden="true" />
    </>
  )
}

export default function Contact() {
  const [msg, setMsg] = useState('')
  const [email, setEmail] = useState('')
  const [honey, setHoney] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('drafting') // drafting | sending | sent

  const onSubmit = async e => {
    e.preventDefault()
    const note = msg.trim(), from = email.trim()
    if (!note) return setError('Write a note first.')
    if (!EMAIL_RE.test(from)) return setError('Add your email so I can reply.')
    if (!live) return setError("Notes can't be sent yet. Find me on LinkedIn for now.")
    if (Date.now() - lastSent() < NOTE_COOLDOWN_MS) {
      return setError('Give it a minute before sending another note.')
    }

    setError('')
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: note, email: from, _gotcha: honey, _subject: 'New note from your portfolio' }),
      })
      if (!res.ok) throw new Error(`Formspree ${res.status}`)
      localStorage.setItem(LAST_SENT_KEY, String(Date.now()))
      setStatus('sent')
    } catch {
      setStatus('drafting')
      setError("That didn't send. Try again, or find me on LinkedIn.")
    }
  }

  const reset = () => {
    setMsg('')
    setStatus('drafting')
  }

  const clearError = setter => e => {
    setter(e.target.value)
    setError('')
  }

  return (
    <Window id="contact" title="leave_a_note.exe" color="var(--pink)" label="Contact" padClass="pad--contact">
      <div className="contact-col">
        <h2 className="win-title">Get in touch</h2>

        {status === 'sent' ? (
          <div className="sent">
            <div className="note note--sent">
              <Tape />
              <span>{msg.trim()}</span>
            </div>
            <div role="status" className="sent__status">Stuck! I will reply to {email.trim()}.</div>
            <button className="btn btn--white press send-btn" type="button" onClick={reset}>Write another</button>
          </div>
        ) : (
          <form className="note-form" noValidate onSubmit={onSubmit}>
            <div className="note">
              <Tape />
              <label className="note__title" htmlFor="msg">Leave me a note</label>
              <textarea
                id="msg"
                rows={5}
                maxLength={2000}
                placeholder="Write here..."
                value={msg}
                onChange={clearError(setMsg)}
              />
            </div>
            <label className="field">
              Your email
              <input
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={clearError(setEmail)}
              />
            </label>
            {/* Spam trap: hidden from people, filled in by bots. Formspree drops those. */}
            <input
              className="visually-hidden"
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honey}
              onChange={e => setHoney(e.target.value)}
            />
            {error && <div role="alert" className="form-error">{error}</div>}
            <button className="btn press send-btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sticking...' : 'Stick it'}
            </button>
          </form>
        )}
      </div>

      <div className="contact-col contact-col--links">
        <div className="find-title">Or find me here</div>
        <a className="link-row" href={links.resume ?? '#contact'}>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="#c7e3ff" stroke="#1e1f4b" strokeWidth="2" strokeLinejoin="round"><path d="M4 4h20l4 4v20H4z" /><path d="M9 4v8h13V4M9 28v-9h14v9" /></svg>
          {links.resume ? 'Resume' : 'Resume [add PDF]'}
        </a>
        <a className="link-row" href={links.linkedin}>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="#e6f3ff" stroke="#1e1f4b" strokeWidth="2" strokeLinejoin="round"><circle cx="16" cy="16" r="12" /><path d="M4 16h24M16 4c-8 8-8 16 0 24M16 4c8 8 8 16 0 24" fill="none" /></svg>
          LinkedIn
        </a>
        <a className="link-row" href={links.github}>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="#e6f3ff" stroke="#1e1f4b" strokeWidth="2" strokeLinejoin="round"><path d="M4 6h24v20H4z" /><path d="M9 12l5 4-5 4M17 21h7" fill="none" /></svg>
          GitHub
        </a>
        {!live && <div className="fine-print">Mockup: notes are not sent yet.</div>}
      </div>
    </Window>
  )
}
