import { motion } from 'framer-motion'

export const EASE = [0.76, 0, 0.24, 1]      // in-out, architectural
export const EASE_OUT = [0.16, 1, 0.3, 1]   // soft deceleration

/** Fade-up on scroll. */
export function Fade({ children, delay = 0, y = 28, as = 'div', className, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }} {...rest}>
      {children}
    </Tag>
  )
}

/** Masked, word-by-word text reveal. `play` lets the hero wait for the loader. */
export function Lines({ text, as = 'h2', className, delay = 0, play, stagger = 0.045, id }) {
  const Tag = motion[as]
  const words = text.split(' ')
  const trigger = play === undefined
    ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
    : { animate: play ? 'show' : 'hide' }
  return (
    <Tag id={id} className={className} initial="hide" aria-label={text} {...trigger}
      variants={{ hide: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {words.map((w, i) => (
        <span className="mask" aria-hidden="true" key={i}>
          <motion.span className="mask__inner"
            variants={{ hide: { y: '110%' }, show: { y: 0, transition: { duration: 1.05, ease: EASE_OUT } } }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Image with clip-path reveal, inner counter-scale and very subtle hover zoom. */
export function Img({ src, alt, ratio = '4 / 3', className = '', priority = false, play, delay = 0, cursor }) {
  const trigger = play === undefined
    ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
    : { animate: play ? 'show' : 'hide' }
  return (
    <motion.div className={`img ${className}`} style={{ aspectRatio: ratio }} data-cursor={cursor}
      initial="hide" {...trigger}
      variants={{ hide: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, delay, ease: EASE } } }}>
      <motion.img src={src} alt={alt} draggable="false"
        loading={priority ? 'eager' : 'lazy'} fetchpriority={priority ? 'high' : undefined} decoding="async"
        variants={{ hide: { scale: 1.25 }, show: { scale: 1, transition: { duration: 1.6, delay, ease: EASE_OUT } } }} />
    </motion.div>
  )
}
