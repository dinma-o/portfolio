// All site content lives here, so copy changes never touch layout code.

export const links = {
  github: 'https://github.com/dinma-o',
  linkedin: 'https://www.linkedin.com/in/chidinmaobiokoye/',
  // TODO: add the resume PDF to public/ and point this at it, e.g. 'resume.pdf'.
  resume: null,
}

export const nav = [
  { href: '#hello', label: 'About', icon: 'about' },
  { href: '#experience', label: 'Experience', icon: 'experience', short: 'Work' },
  { href: '#projects', label: 'Projects', icon: 'projects', short: 'Projects' },
  { href: '#skills', label: 'Skills', icon: 'skills', short: 'Skills' },
  { href: '#contact', label: 'Contact', icon: 'contact', short: 'Contact' },
]

export const hero = {
  name: 'Chidinma',
  role: 'Software Engineer',
  blurb: 'I love backend and API work, and making systems better: safer, faster and easier to build on.',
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
