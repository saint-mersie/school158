import { useEffect, useRef, useState } from 'react'

export default function FadeIn({ as: Tag = 'div', className = '', children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      setVisible(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry?.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`fade-in-up ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </Tag>
  )
}

