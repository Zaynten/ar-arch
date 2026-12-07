import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/** Cursor label that only appears over [data-cursor] elements on fine pointers. */
export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 260, damping: 28 }), sy = useSpring(y, { stiffness: 260, damping: 28 })
  const [label, setLabel] = useState(null)
  const fine = useRef(typeof window !== 'undefined' && window.matchMedia('(hover:hover) and (pointer:fine)').matches)

  useEffect(() => {
    if (!fine.current) return
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); setLabel(e.target.closest?.('[data-cursor]')?.dataset.cursor || null) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  if (!fine.current) return null
  return (
    <motion.div className="cursor" aria-hidden="true" style={{ x: sx, y: sy }}
      animate={{ scale: label ? 1 : 0, opacity: label ? 1 : 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
      <span>{label}</span>
    </motion.div>
  )
}
