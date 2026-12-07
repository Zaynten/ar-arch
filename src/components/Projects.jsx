import { projects } from '../data.js'
import { Fade, Img, Lines } from './motion.jsx'

function Project({ p, i }) {
  const layout = ['a', 'b', 'c', 'd'][i % 4]
  return (
    <article className={`project project--${layout}`}>
      <div className="project__media">
        <a href={`#/project/${p.slug}`} aria-label={`View ${p.title}`} tabIndex={-1}><Img src={p.image} alt={p.alt} ratio={layout === 'b' ? '4 / 5' : layout === 'c' ? '21 / 9' : '3 / 2'} cursor="View" /></a>
      </div>
      <div className="project__body">
        <Fade as="p" className="project__idx">{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</Fade>
        <Lines as="h3" text={p.title} className="project__title" />
        <Fade as="dl" className="project__meta" delay={0.1}>
          <div><dt>Location</dt><dd>{p.location}</dd></div>
          <div><dt>Category</dt><dd>{p.category}</dd></div>
          <div><dt>Completed</dt><dd>{p.year}</dd></div>
        </Fade>
        <Fade as="p" className="project__text" delay={0.2}>{p.concept}</Fade>
        <Fade delay={0.3}><a href={`#/project/${p.slug}`} className="ulink ulink--small">View project</a></Fade>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <header className="section__head">
          <Fade as="p" className="eyebrow">Selected Work</Fade>
          <Lines as="h2" text="Featured projects" className="h2" />
          <Fade as="p" className="section__aside" delay={0.15}>Four recent works across South India — each shaped by its site, its climate and the way its owners live.</Fade>
        </header>
        <div className="projects">
          {projects.map((p, i) => <Project key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
