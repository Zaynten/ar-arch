import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_OUT } from './motion.jsx'

/** Accessible custom select (listbox pattern) styled to match the studio design. */
export default function Dropdown({ label, name, options, defaultValue }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(defaultValue ?? options[0])
  const [active, setActive] = useState(0)
  const root = useRef(null)
  const id = useId()

  useEffect(() => {
    const away = (e) => { if (!root.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', away)
    return () => document.removeEventListener('mousedown', away)
  }, [])

  const openList = () => { setActive(Math.max(0, options.indexOf(value))); setOpen(true) }
  const pick = (o) => { setValue(o); setOpen(false) }

  const onKey = (e) => {
    if (!open && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); return openList() }
    if (!open) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a + 1) % options.length) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a - 1 + options.length) % options.length) }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0) }
    else if (e.key === 'End') { e.preventDefault(); setActive(options.length - 1) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(options[active]) }
    else if (e.key === 'Escape' || e.key === 'Tab') setOpen(false)
  }

  return (
    <div className={`dd ${open ? 'dd--open' : ''}`} ref={root}>
      <span className="dd__label" id={`${id}-l`}>{label}</span>
      <input type="hidden" name={name} value={value} />
      <button type="button" className="dd__btn" role="combobox" aria-haspopup="listbox" aria-expanded={open}
        aria-controls={`${id}-list`} aria-labelledby={`${id}-l ${id}-b`} onClick={() => (open ? setOpen(false) : openList())} onKeyDown={onKey}
        aria-activedescendant={open ? `${id}-o${active}` : undefined}>
        <span id={`${id}-b`}>{value}</span>
        <svg className="dd__chev" width="14" height="8" viewBox="0 0 14 8" aria-hidden="true"><path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-l`} className="dd__list"
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }} animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }} transition={{ duration: 0.5, ease: EASE_OUT }}>
            {options.map((o, i) => (
              <li key={o} id={`${id}-o${i}`} role="option" aria-selected={o === value}
                className={`dd__opt ${i === active ? 'is-active' : ''} ${o === value ? 'is-selected' : ''}`}
                onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
                <span className="dd__n">0{i + 1}</span>
                <span className="dd__t">{o}</span>
                <svg className="dd__tick" width="14" height="10" viewBox="0 0 14 10" aria-hidden="true"><path d="M1 5l4 4 8-8" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
