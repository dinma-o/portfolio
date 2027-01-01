import { useLayoutEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './useReducedMotion.js'

// 'static' (never animates) | 'pre' (waiting below the fold) | 'in' (opened).
// Only elements that start below the fold are hidden, and they open once.
export default function useReveal() {
  const ref = useRef(null)
  const [state, setState] = useState('static')

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
    setState('pre')
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setState('in')
        io.disconnect()
      },
      // Start as soon as the window's top edge comes on screen, so no empty box shows.
      { threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return [ref, state]
}
