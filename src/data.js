// All site content lives here, so copy changes never touch layout code.

export const links = {
  github: 'https://github.com/dinma-o',
  linkedin: 'https://www.linkedin.com/in/chidinmaobiokoye/',
  // Kept in two parts and joined at runtime, so the address never appears
  // whole in the page or bundle for simple email-harvesting bots.
  email: ['dinma.obiokoye', 'gmail.com'],
  // TODO: add the resume PDF to public/ and point this at it, e.g. 'resume.pdf'.
  resume: null,
}

export const nav = [
  { href: '#about', label: 'About', icon: 'about', window: 'about_me.txt' },
  { href: '#experience', label: 'Experience', icon: 'experience', short: 'Work', window: 'experience_folder' },
  { href: '#projects', label: 'Projects', icon: 'projects', short: 'Projects', window: 'C:\\dinma\\projects' },
  { href: '#skills', label: 'Skills', icon: 'skills', short: 'Skills', window: 'my_laptop.png' },
  { href: '#contact', label: 'Contact', icon: 'contact', short: 'Contact', window: 'leave_a_note.exe' },
]

export const hero = {
  name: 'Chidinma',
  role: 'Software Engineer',
  // Two lines: the program, then school and availability.
  status: ['4th-year Software Engineering Co-op', ['University of Alberta', 'open to 2027 roles']],
  blurb: 'I love backend and API work, and making systems better: safer, faster and easier to build on.',
}

export const about = {
  lead: "I'm a software engineer who likes the parts of software that people rely on but rarely see.",
  highlight: 'rely on but rarely see',
  body: [
    'At Geotab, that has meant improving API rate limiting, writing tests that protect older customer integrations, and tracing production issues.',
    "I also work on control software for a prosthetic leg with the University of Alberta Bionix Club, and I've mentored middle school students in Python.",
    'Whatever the project, I like to leave a system a little safer, faster and easier to build on than I found it.',
  ],
  // Quick-scan panel, drawn from the experience below.
  facts: [
    { label: 'Now', text: 'SDK team intern at Geotab', color: 'var(--pink)' },
    { label: 'Building', text: 'Prosthetic leg software, Bionix', color: 'var(--teal)' },
    { label: 'Taught', text: 'Python to middle schoolers', color: 'var(--purple)' },
    { label: 'School', text: 'University of Alberta', color: 'var(--yellow)' },
  ],
}

export const experience = [
  {
    org: 'Geotab',
    tint: '#ffd3e5',
    roles: [
      {
        title: 'Software Engineer Intern, SDK team',
        dates: 'May to Dec 2026',
        points: [
          'Improved API rate limiting to better protect public endpoints',
          'Built compatibility tests that protect older customer integrations',
          'Added AI-assisted review checks that flag breaking API changes',
          'Fixed production issues traced through Sentry',
        ],
        stack: 'C#, .NET, Java, BigQuery, Sentry',
      },
      {
        title: 'Technical Services Analyst Intern',
        dates: 'Jan to Aug 2025',
        points: [
          'Built an AI support assistant that hands harder cases to experts through Jira',
          'Automated account unlocks and password resets',
          'Resolved issues across Windows, macOS and Linux, and documented the fixes',
        ],
        stack: 'Python, RAG, pgvector, GCP, Jira',
      },
    ],
  },
  {
    org: 'Bionix',
    tint: '#c9f1e8',
    roles: [
      {
        title: 'Software Team, Prosthetic Control',
        subtitle: 'University of Alberta Bionix Club',
        dates: 'Sep 2024 to now',
        points: [
          'Developing direct control for a prosthetic leg using Bayesian filtering on EMG data',
          'Built pipelines that filter raw EMG signals for motor control',
          'Integrating software with IMUs and motor drivers alongside the electrical team',
        ],
        stack: 'Python, NumPy, SciPy',
      },
    ],
  },
  {
    org: 'Future Creators',
    tint: '#e4daff',
    roles: [
      {
        title: 'Instructor and Team Lead',
        dates: 'Jan 2024 to Jan 2025',
        points: [
          'Led a 6-person agile team building a Python learning game',
          'Built the Tkinter interface and gathered lesson content with BeautifulSoup',
          'Mentored middle school students in Python',
        ],
        stack: 'Python, Tkinter, BeautifulSoup',
      },
    ],
  },
]

// `art` names a drawing in components/ProjectArt.jsx; `color` is its panel.
export const projects = [
  {
    name: 'Multiplayer Poker',
    blurb: 'Owned the server and network protocol for a three-person team: 3 poker variants, load tested with 7+ clients.',
    stack: 'Rust, TCP, serde, egui',
    href: 'https://github.com/dinma-o/multiplayer-poker-rust',
    art: 'cards',
    color: '#4fd1b5',
  },
  {
    name: 'Quartz Events',
    badges: ['1000+ user capacity'],
    blurb: 'Android event lottery app built by a team of six, with live data and automated tests.',
    stack: 'Java, Firestore, JUnit, Espresso',
    href: 'https://github.com/Airstrip123/quartz-events',
    art: 'ticket',
    color: '#ff9cc8',
  },
  {
    name: 'NeuroMotion',
    badges: ['natHacks 2nd place', '73% accuracy'],
    blurb: 'Brain-computer interface that turns EEG signals into commands, with a live brainwave dashboard.',
    stack: 'Python, Flask, OpenBCI',
    href: 'https://github.com/dinma-o/neuroMotion',
    art: 'pulse',
    color: '#a98bff',
  },
  {
    name: 'NeuroTune',
    blurb: 'Hands-free music player for people with motor impairments, controlled by eye tracking and EEG mood detection.',
    stack: 'Python, Flask, SVM, eye tracking',
    href: 'https://github.com/dinma-o/NeuroTune',
    art: 'eye',
    color: '#ffd84d',
  },
  {
    name: 'AI Support Chatbot',
    badges: ['25% fewer repetitive tickets'],
    blurb: 'Internal support chatbot with semantic search over documentation and automated ticket triage.',
    stack: 'Python, Jira API, vector DB, GCP',
    href: null, // internal Geotab work: no public code
    art: 'chat',
    color: '#9fd6ff',
  },
]

export const skills = [
  { group: 'Languages', color: '#ff9cc8', items: ['C#', 'Java', 'Python', 'Rust', 'TypeScript', 'SQL', 'Bash'] },
  { group: 'AI', color: '#c9b6ff', items: ['RAG', 'MCP', 'Agentic workflows', 'AI-assisted code review', 'pgvector'] },
  { group: 'Cloud / Infra', color: '#9fd6ff', items: ['Google Cloud Platform', 'Linux', 'GitLab CI'] },
  { group: 'Frameworks', color: '#8fe3cf', items: ['.NET', 'Flask', 'JUnit', 'Mockito', 'Espresso', 'NumPy', 'SciPy'] },
  { group: 'Tools', color: '#ffd84d', items: ['Git', 'Sentry', 'Jira', 'BigQuery', 'PostgreSQL', 'Firestore', 'NuGet'] },
]

export const emailAddress = () => links.email.join('@')
