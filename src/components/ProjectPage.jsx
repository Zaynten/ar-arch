import { motion } from 'framer-motion'
import { projects } from '../data.js'
import { Fade, Img, Lines } from './motion.jsx'

export default function ProjectPage({ project, go }) {
  const i = projects.indexOf(project)
  const next = projects[(i + 1) % projects.length]
  const meta = [['Location', project.location], ['Category', project.category], ['Completed', project.year], ...project.facts]

  return (
    <article className="pp" aria-labelledby="pp-title">
      <header className="wrap pp__head">
        <Fade as="a" href="#/" className="pp__back ulink ulink--small" onClick={(e) => { e.preventDefault(); go('#projects') }}>← All projects</Fade>
        <Fade as="p" className="eyebrow" delay={0.05}>{project.category} · {project.year}</Fade>
        <Lines as="h1" id="pp-title" className="pp__title" text={project.title} delay={0.1} />
      </header>

      <div className="wrap"><Img src={project.hero} alt={project.alt} ratio="21 / 9" className="pp__hero" priority /></div>

      <section className="wrap pp__intro">
        <dl className="pp__meta">
          {meta.map(([k, v], n) => (
            <Fade key={k} delay={0.04 * n}><dt>{k}</dt><dd>{v}</dd></Fade>
          ))}
        </dl>
        <div className="pp__story">
          <Fade as="p" className="pp__lead">{project.concept}</Fade>
          {project.overview.map((t, n) => <Fade as="p" key={n} className="pp__text" delay={0.08 * (n + 1)}>{t}</Fade>)}
        </div>
      </section>

      <section className="wrap pp__gallery" aria-label={`${project.title} gallery`}>
        {project.gallery.map((g, n) => (
          <figure key={g.src} className={`pp__fig pp__fig--${n}`}>
            <Img src={g.src} alt={g.alt} ratio={n === 0 ? '16 / 9' : n === 1 ? '4 / 5' : '4 / 3'} cursor={null} />
            <Fade as="figcaption" delay={0.1}>{g.caption}</Fade>
          </figure>
        ))}
      </section>

      <section className="pp__next" aria-label="Next project">
        <div className="wrap pp__nextgrid">
          <div>
            <Fade as="p" className="eyebrow">Next project</Fade>
            <a href={`#/project/${next.slug}`} className="pp__nextlink">
              <Lines as="h2" className="h2" text={next.title} />
              <span className="cta cta--dark"><span>View project</span><b aria-hidden="true">→</b></span>
            </a>
          </div>
          <a href={`#/project/${next.slug}`} tabIndex={-1} aria-hidden="true"><Img src={next.image} alt="" ratio="4 / 3" cursor="View" /></a>
        </div>
      </section>

      <section className="wrap pp__cta">
        <Fade as="p" className="pp__ctatext">Planning a home or a building of your own?</Fade>
        <Fade delay={0.1}><a href="#contact" className="btn btn--outline" onClick={(e) => { e.preventDefault(); go('#contact') }}>Start a conversation <b aria-hidden="true">→</b></a></Fade>
      </section>
    </article>
  )
}
