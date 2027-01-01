import { useState } from 'react'
import Window from './Window.jsx'
import { links, emailAddress } from '../data.js'
import '../styles/contact.css'

const SUBJECT = 'Hello from your portfolio'

const mailto = (body = '') =>
  `mailto:${emailAddress()}?subject=${encodeURIComponent(SUBJECT)}` +
  (body ? `&body=${encodeURIComponent(body)}` : '')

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
  const [stuck, setStuck] = useState(false)

  // "Stick it" opens the visitor's own email app with the note filled in.
  const onSubmit = e => {
    e.preventDefault()
    const note = msg.trim()
    window.location.href = mailto(note)
    if (note) setStuck(true)
  }

  return (
    <Window id="contact" title="leave_a_note.exe" color="var(--pink)" label="Contact" padClass="pad--contact" stagger>
      <div className="contact-col">
        <h2 className="win-title">Get in touch</h2>

        {stuck ? (
          <div className="sent">
            <div className="note note--sent">
              <Tape />
              <span>{msg.trim()}</span>
            </div>
            <div role="status" className="sent__status">
              Stuck! Your email app should open with this note. Just hit send.
            </div>
            <button className="btn btn--white press send-btn" type="button" onClick={() => { setMsg(''); setStuck(false) }}>
              Write another
            </button>
          </div>
        ) : (
          <form className="note-form" onSubmit={onSubmit}>
            <div className="note">
              <Tape />
              <label className="note__title" htmlFor="msg">Leave me a note</label>
              <textarea
                id="msg"
                rows={5}
                maxLength={1500}
                placeholder="Write here..."
                value={msg}
                onChange={e => setMsg(e.target.value)}
              />
            </div>
            <button className="btn press send-btn" type="submit">Stick it</button>
            <p className="note-hint">Opens your email app with the note filled in.</p>
          </form>
        )}
      </div>

      <div className="contact-col contact-col--links">
        <div className="find-title">Or find me here</div>
        {links.resume && (
          <a className="link-row" href={links.resume}>
            <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="#c7e3ff" stroke="#1e1f4b" strokeWidth="2" strokeLinejoin="round"><path d="M4 4h20l4 4v20H4z" /><path d="M9 4v8h13V4M9 28v-9h14v9" /></svg>
            Resume
          </a>
        )}
        <a className="link-row" href={links.linkedin}>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="#e6f3ff" stroke="#1e1f4b" strokeWidth="2" strokeLinejoin="round"><circle cx="16" cy="16" r="12" /><path d="M4 16h24M16 4c-8 8-8 16 0 24M16 4c8 8 8 16 0 24" fill="none" /></svg>
          LinkedIn
        </a>
        <a className="link-row" href={mailto()}>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="#fff0b3" stroke="#1e1f4b" strokeWidth="2" strokeLinejoin="round"><path d="M4 8h24v16H4z" /><path d="M4 8l12 10 12-10" fill="none" /></svg>
          Email
        </a>
        <a className="link-row" href={links.github}>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="#e6f3ff" stroke="#1e1f4b" strokeWidth="2" strokeLinejoin="round"><path d="M4 6h24v20H4z" /><path d="M9 12l5 4-5 4M17 21h7" fill="none" /></svg>
          GitHub
        </a>
      </div>
    </Window>
  )
}
