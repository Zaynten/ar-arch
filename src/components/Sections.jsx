import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Fade, Img, Lines, EASE_OUT } from './motion.jsx'
import Dropdown from './Dropdown.jsx'
import { principles, services, stats, founder, studio, projectTypes } from '../data.js'

gsap.registerPlugin(ScrollTrigger)

/* ---------- Studio introduction (split layout) ---------- */
export function Intro() {
  const points = ['Context-driven design', 'Timeless architecture', 'Sustainable materials', 'Attention to detail', 'Human-centered spaces']
  return (
    <section className="section section--sand" id="studio" aria-labelledby="intro-title">
      <div className="wrap split">
        <div className="split__media"><Img src="/images/studio.svg" alt="Sunlit studio interior with stone columns and a timber stair" ratio="4 / 5" /></div>
        <div className="split__text">
          <Fade as="p" className="eyebrow">The Studio</Fade>
          <Lines as="h2" id="intro-title" className="h2" text="We believe architecture is more than space. It is an experience." />
          <Fade as="p" className="lede" delay={0.1}>
            AR Architects is a Chennai studio of architects, interior designers and landscape designers. We work slowly and carefully — on fewer projects, with more attention — so that every building answers its place and the people who will live in it.
          </Fade>
          <ul className="points">
            {points.map((t, i) => (
              <Fade as="li" key={t} delay={0.05 * i}><span>0{i + 1}</span>{t}</Fade>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- Philosophy ---------- */
export function Philosophy() {
  return (
    <section className="section section--dark" id="approach" aria-labelledby="approach-title">
      <div className="wrap">
        <header className="section__head">
          <Fade as="p" className="eyebrow">Architectural Philosophy</Fade>
          <Lines as="h2" id="approach-title" className="h2" text="Three ideas guide every drawing." />
        </header>
        <ol className="principles">
          {principles.map((p, i) => (
            <Fade as="li" className="principle" key={p.n} delay={0.05}>
              <span className="principle__n">{p.n}</span>
              <h3 className="principle__t">{p.title}</h3>
              <p className="principle__d">{p.text}</p>
              <i className="principle__line" aria-hidden="true" />
            </Fade>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Services ---------- */
export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap services">
        <header className="services__head">
          <Fade as="p" className="eyebrow">Services</Fade>
          <Lines as="h2" id="services-title" className="h2" text="What we do" />
        </header>
        <ul className="services__list">
          {services.map((s, i) => (
            <Fade as="li" key={s.title} delay={0.04 * i} className="service">
              <span className="service__n">0{i + 1}</span>
              <span className="service__t">{s.title}</span>
              <span className="service__note">{s.note}</span>
              <b className="service__arrow" aria-hidden="true">→</b>
            </Fade>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Full-width image with GSAP parallax ---------- */
export function FullBleed() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.bleed__img', { yPercent: -10 }, { yPercent: 10, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section className="bleed" ref={ref} aria-label="Statement">
      <img className="bleed__img" src="/images/monolith.svg" alt="Monolithic concrete house at golden hour" loading="lazy" decoding="async" />
      <div className="bleed__scrim" />
      <Lines as="p" className="bleed__quote" text="Spaces designed to stand the test of time." />
    </section>
  )
}

/* ---------- About ---------- */
function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const o = { v: 0 }
    const t = gsap.to(o, { v: value, duration: 1.8, ease: 'power3.out', onUpdate: () => setN(Math.round(o.v)) })
    return () => t.kill()
  }, [inView, value])
  return <span ref={ref}>{n}{suffix}</span>
}

export function About() {
  return (
    <section className="section section--sand" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about__top">
          <div>
            <Fade as="p" className="eyebrow">About</Fade>
            <Lines as="h2" id="about-title" className="h2" text="A small studio with a long view." />
          </div>
          <div>
            <Fade as="p" className="lede">
              Founded in {studio.est}, AR Architects grew from a single drawing table into a multidisciplinary practice. Our philosophy is simple: build less, build better, and let light, proportion and material do the talking.
            </Fade>
            <Fade as="p" className="lede" delay={0.1}>
              We take the time to understand how a family lives, how a site breathes and how a building will age — then draw only what is necessary.
            </Fade>
          </div>
        </div>

        <dl className="stats">
          {stats.map((s, i) => (
            <Fade key={s.label} className="stat" delay={0.08 * i}>
              <dt>{s.label}</dt>
              <dd><Counter value={s.value} suffix={s.suffix} /></dd>
            </Fade>
          ))}
        </dl>

        <div className="founder">
          <div className="founder__media"><Img src={founder.image} alt={founder.alt} ratio="4 / 5" /></div>
          <div className="founder__text">
            <Fade as="p" className="eyebrow">The Founder</Fade>
            <Lines as="h3" className="founder__name" text={founder.name} />
            <Fade as="p" className="founder__role" delay={0.1}>{founder.role}</Fade>
            <Fade as="blockquote" className="founder__quote" delay={0.2}>“{founder.quote}”</Fade>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */
export function Contact() {
  // idle | sending | sent | error
  const [status, setStatus] = useState('idle')
  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    if (d.get('botcheck')) return // spam trap: real visitors never see this field

    // No key configured yet -> fall back to the visitor's mail app so no enquiry is lost.
    if (!studio.formKey) {
      const body = `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nProject type: ${d.get('type')}\n\n${d.get('message')}`
      window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent('Project enquiry — ' + d.get('type'))}&body=${encodeURIComponent(body)}`
      return setStatus('sent')
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: studio.formKey,
          subject: `New enquiry from ${d.get('name')} — ${d.get('type')}`,
          from_name: 'AR Architects website',
          name: d.get('name'), email: d.get('email'), project_type: d.get('type'), message: d.get('message'),
          replyto: d.get('email'),
        }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      form.reset(); setStatus('sent')
    } catch {
      setStatus('error')
    }
  }
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div>
          <Fade as="p" className="eyebrow">Contact</Fade>
          <Lines as="h2" id="contact-title" className="h2 h2--xl" text="Let's create something meaningful." />
          <Fade as="address" className="details" delay={0.15}>
            <p><span>Email</span><a className="ulink" href={`mailto:${studio.email}`}>{studio.email}</a></p>
            <p><span>Phone</span><a className="ulink" href={`tel:${studio.phone.replace(/\s/g, '')}`}>{studio.phone}</a></p>
            <p><span>Studio</span>{studio.address}</p>
            <p><span>Instagram</span><a className="ulink" href={studio.instagram} target="_blank" rel="noreferrer">@ararchitects</a></p>
          </Fade>
        </div>
        <Fade as="form" className="form" onSubmit={submit} delay={0.1}>
          <input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
          <label><span>Name</span><input name="name" required autoComplete="name" /></label>
          <label><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
          <Dropdown label="Project type" name="type" options={projectTypes} />
          <label><span>Message</span><textarea name="message" rows="4" required placeholder="Tell us about your site, your plans and your timeline." /></label>
          <button className="btn btn--solid" type="submit" disabled={status === 'sending'}><span>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</span><b aria-hidden="true">→</b></button>
          <p className={`form__note ${status === 'error' ? 'is-error' : ''}`} role="status" aria-live="polite">
            {status === 'sent' && 'Thank you — your enquiry has been sent. We will reply within two working days.'}
            {status === 'error' && `Sorry, something went wrong. Please email us directly at ${studio.email}.`}
          </p>
        </Fade>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */
export function Footer({ go }) {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <a href="#top" className="footer__brand" onClick={(e) => { e.preventDefault(); go('#top') }}>AR Architects</a>
        <nav aria-label="Footer" className="footer__nav">
          {['#projects', '#studio', '#approach', '#contact'].map((h) => (
            <a key={h} className="ulink" href={h} onClick={(e) => { e.preventDefault(); go(h) }}>{h.slice(1)[0].toUpperCase() + h.slice(2)}</a>
          ))}
        </nav>
        <div className="footer__social">
          <a className="ulink" href={studio.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a className="ulink" href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="ulink" href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
        </div>
      </div>
      <div className="wrap footer__base">
        <span>© {new Date().getFullYear()} AR Architects. All rights reserved.</span>
        <span>{studio.location} · {studio.coords}</span>
      </div>
    </footer>
  )
}
