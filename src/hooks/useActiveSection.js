import { useEffect, useState } from 'react'

// Which section is crossing the middle of the screen right now.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join(',')

  useEffect(() => {
    const els = key.split(',').map(id => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [key])

  return active
}
