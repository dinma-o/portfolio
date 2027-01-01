// Project card illustrations. The first three are verbatim from the design;
// `eye` and `chat` are drawn in the same style (cream fill, 3px navy outline).
const line = { stroke: '#1e1f4b', strokeWidth: 3, strokeLinejoin: 'round' }

const art = {
  cards: (
    <svg width="150" height="90" viewBox="0 0 150 90" aria-hidden="true">
      <path d="M18 20l36-8 12 60-36 8z" fill="#fffdf6" {...line} />
      <path d="M96 12l36 8-12 60-36-8z" fill="#fffdf6" {...line} />
      <path d="M55 8h40v66H55z" fill="#fffdf6" {...line} />
      <path d="M75 55C58 43 63 28 75 37c12-9 17 6 0 18z" fill="#b8324f" />
    </svg>
  ),
  ticket: (
    <svg width="130" height="90" viewBox="0 0 130 90" aria-hidden="true">
      <path d="M10 18h110v18a9 9 0 000 18v18H10V54a9 9 0 000-18z" fill="#c7e3ff" {...line} />
      <path d="M32 35h66M32 47h66M32 59h38" stroke="#1e1f4b" strokeWidth="4" />
    </svg>
  ),
  pulse: (
    <svg width="170" height="80" viewBox="0 0 170 80" aria-hidden="true">
      <rect x="5" y="5" width="160" height="70" rx="6" fill="#1e1f4b" />
      <path d="M15 42h30l8-22 10 40 9-28 7 10h18l9-24 10 34 7-10h32" fill="none" stroke="#c7e3ff" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  ),
  eye: (
    <svg width="150" height="90" viewBox="0 0 150 90" aria-hidden="true">
      <path d="M10 48Q62 0 114 48Q62 96 10 48z" fill="#fffdf6" {...line} />
      <circle cx="62" cy="48" r="17" fill="#a98bff" {...line} />
      <circle cx="62" cy="48" r="7" fill="#1e1f4b" />
      <circle cx="67" cy="43" r="3" fill="#fffdf6" />
      <path d="M132 14v30" stroke="#1e1f4b" strokeWidth="4" />
      <path d="M132 14l12 5v10l-12-5" fill="#1e1f4b" />
      <ellipse cx="125" cy="45" rx="8" ry="6" fill="#1e1f4b" />
    </svg>
  ),
  chat: (
    <svg width="150" height="90" viewBox="0 0 150 90" aria-hidden="true">
      <path d="M22 10h76a8 8 0 018 8v30a8 8 0 01-8 8H48L34 70V56H22a8 8 0 01-8-8V18a8 8 0 018-8z" fill="#fffdf6" {...line} />
      <circle cx="42" cy="33" r="5" fill="#1e1f4b" />
      <circle cx="60" cy="33" r="5" fill="#1e1f4b" />
      <circle cx="78" cy="33" r="5" fill="#1e1f4b" />
      <path d="M98 44h36a6 6 0 016 6v16a6 6 0 01-6 6h-4v12l-12-12H98a6 6 0 01-6-6V50a6 6 0 016-6z" fill="#c7e3ff" {...line} />
      <path d="M104 55h24M104 63h14" stroke="#1e1f4b" strokeWidth="3" />
    </svg>
  ),
}

export default function ProjectArt({ name }) {
  return art[name]
}
