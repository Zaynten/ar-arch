import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Cursor from './components/Cursor.jsx'
import ProjectPage from './components/ProjectPage.jsx'
import { projects } from './data.js'
import { Intro, Philosophy, Services, FullBleed, About, Contact, Footer } from './components/Sections.jsx'

gsap.registerPlugin(ScrollTrigger)

const parse = () => {
  const m = window.location.hash.match(/^#\/project\/([\w-]+)/)
  return m ? projects.find((p) => p.slug === m[1]) || null : null
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [project, setProject] = useState(parse)
  const lenis = useRef(null)
  const pending = useRef(null)

  // Hash routing: #/project/<slug> shows a project page, anything else the home page.
  useEffect(() => {
    const on = () => setProject(parse())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1500)
    return () => clearTimeout(t)
  }, [])

  // Smooth scrolling, kept in sync with GSAP ScrollTrigger.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) })
    lenis.current = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (time) => l.raf(time * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null }
  }, [])

  const scrollTo = useCallback((href) => {
    const el = href === '#top' ? 0 : document.querySelector(href)
    if (lenis.current) lenis.current.scrollTo(el, { offset: href === '#top' ? 0 : -40, duration: 1.4 })
    else (el === 0 ? window.scrollTo({ top: 0, behavior: 'smooth' }) : el?.scrollIntoView({ behavior: 'smooth' }))
  }, [])

  const go = useCallback((href) => {
    if (parse()) { pending.current = href; window.location.hash = '#/'; return }
    scrollTo(href)
  }, [scrollTo])

  // After each route change: jump to top for a project page, or to the section we were sent to.
  useEffect(() => {
    if (project) { lenis.current ? lenis.current.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0); return }
    const target = pending.current; pending.current = null
    if (!target) return
    const t = setTimeout(() => scrollTo(target), 700)
    return () => clearTimeout(t)
  }, [project, scrollTo])

  return (
    <>
      <a className="skip" href="#projects">Skip to content</a>
      <Loader done={ready} />
      <Nav go={go} show={ready} solid={!!project} />
      <AnimatePresence mode="wait">
        <motion.main key={project ? project.slug : 'home'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
          {project ? <ProjectPage project={project} go={go} /> : (
            <>
              <Hero play={ready} go={go} />
              <Projects />
              <Intro />
              <Philosophy />
              <Services />
              <FullBleed />
              <About />
              <Contact />
            </>
          )}
        </motion.main>
      </AnimatePresence>
      <Footer go={go} />
      <Cursor />
    </>
  )
}
