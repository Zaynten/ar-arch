import { motion } from 'framer-motion'
import { EASE } from './motion.jsx'
import { studio } from '../data.js'

export default function Loader({ done }) {
  return (
    <motion.div className="loader" aria-hidden="true" initial={{ y: 0 }}
      animate={done ? { y: '-100%' } : { y: 0 }} transition={{ duration: 1.1, ease: EASE }}
      style={{ pointerEvents: done ? 'none' : 'auto' }}>
      <motion.span className="loader__name" initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: done ? 0 : 1, y: 0 }} transition={{ duration: 0.8, delay: done ? 0 : 0.2 }}>
        {studio.name}
      </motion.span>
      <motion.span className="loader__line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.3, ease: EASE }} />
    </motion.div>
  )
}
