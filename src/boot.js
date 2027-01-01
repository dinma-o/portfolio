import { prefersReducedMotion } from './hooks/useReducedMotion.js'

const KEY = 'booted'

const seen = () => {
  try { return sessionStorage.getItem(KEY) === '1' } catch { return true }
}
export const rememberBoot = () => {
  try { sessionStorage.setItem(KEY, '1') } catch { /* fine: it just may show again */ }
}

// Phones and tablets skip it: on a slow phone it delayed the first real
// view by ~1.5s. Touch-first screens are detected by their pointer.
const isPhone = () => window.matchMedia('(pointer: coarse), (max-width: 700px)').matches

// Show once per session, and never when it would get in the way.
export const shouldBoot = () =>
  typeof window !== 'undefined' &&
  !isPhone() &&
  !seen() &&
  !location.hash &&
  !navigator.webdriver &&
  !prefersReducedMotion()
