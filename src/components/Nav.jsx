import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, studio } from '../data.js'
import { EASE } from './motion.jsx'

export default function Nav({ go, show, solid: forceSolid }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 80)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const click = (e, href) => { e.preventDefault(); setOpen(false); go(href) }

  return (
    <motion.header className={`nav ${solid || forceSolid ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}
      initial={{ y: -24, opacity: 0 }} animate={show ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.9, delay: 0.5, ease: EASE }}>
      <a className="nav__brand" href="#top" onClick={(e) => click(e, '#top')} aria-label={`${studio.name} — home`}>
        <span className="nav__mark">AR</span><span className="nav__word">Architects</span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        {nav.slice(0, 3).map((l) => (
          <a key={l.href} href={l.href} className="ulink" onClick={(e) => click(e, l.href)}>{l.label}</a>
        ))}
        <a href="#contact" className="btn btn--outline" onClick={(e) => click(e, '#contact')}>Contact</a>
      </nav>
      <button className="nav__toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
        <span className="sr">Menu</span><i /><i />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="menu" initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.8, ease: EASE }}>
            {nav.map((l, i) => (
              <motion.a key={l.href} href={l.href} onClick={(e) => click(e, l.href)}
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.08, duration: 0.7 }}>
                <small>0{i + 1}</small>{l.label}
              </motion.a>
            ))}
            <p className="menu__foot">{studio.email}<br />{studio.location}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
