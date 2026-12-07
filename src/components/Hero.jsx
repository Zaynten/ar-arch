import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Lines, Img, EASE_OUT } from './motion.jsx'
import { studio } from '../data.js'

export default function Hero({ play, go }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section className="hero" id="top" ref={ref} aria-labelledby="hero-title">
      <motion.div className="hero__media" style={{ y }}>
        <Img src="/images/hero.svg" alt="Contemporary residence glowing at dusk beside a still reflecting pool" ratio="auto" className="hero__img" priority play={play} />
        <div className="hero__scrim" />
      </motion.div>

      <motion.div className="hero__inner" style={{ opacity: fade }}>
        <motion.p className="hero__eyebrow" initial={{ opacity: 0, y: 14 }} animate={play ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.9, ease: EASE_OUT }}>
          Architecture &amp; Interiors — {studio.location}
        </motion.p>
        <h1 id="hero-title" className="hero__title">
          <Lines as="span" text="Architecture that shapes the way we live." play={play} delay={0.8} />
        </h1>
        <div className="hero__row">
          <motion.p className="hero__text" initial={{ opacity: 0, y: 18 }} animate={play ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 1.5, ease: EASE_OUT }}>
            We design homes and buildings that begin with place — its light, its climate and its people — and are made to be lived in for generations.
          </motion.p>
          <motion.a href="#projects" className="cta" onClick={(e) => { e.preventDefault(); go('#projects') }}
            initial={{ opacity: 0, y: 18 }} animate={play ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 1.7, ease: EASE_OUT }}>
            <span>Explore our projects</span><b aria-hidden="true">→</b>
          </motion.a>
        </div>
      </motion.div>

      <motion.div className="scroll" aria-hidden="true" initial={{ opacity: 0 }} animate={play ? { opacity: 1 } : {}} transition={{ delay: 2.2, duration: 1 }}>
        <span>Scroll</span><i />
      </motion.div>
    </section>
  )
}
