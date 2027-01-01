import { prefersReducedMotion } from './hooks/useReducedMotion.js'

const KEY = 'booted'

const seen = () => {
  try { return sessionStorage.getItem(KEY) === '1' } catch { return true }
}
export const rememberBoot = () => {
  try { sessionStorage.setItem(KEY, '1') } catch { /* fine: it just may show again */ }
}

// Show once per session, and never when it would get in the way.
export const shouldBoot = () =>
  typeof window !== 'undefined' &&
  !seen() &&
  !location.hash &&
  !navigator.webdriver &&
  !prefersReducedMotion()
