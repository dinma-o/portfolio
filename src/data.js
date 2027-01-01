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
