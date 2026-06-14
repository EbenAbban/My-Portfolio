import { useEffect, useRef } from 'react'
import './Projects.css'

const projects = [
  {
    title:  'CryptoSentinel',
    tag:    'Web3 · Python',
    desc:   'An automated crypto trading bot with real-time market analysis, risk management rules, and Telegram alerts. Runs 24/7 on a VPS with a live dashboard.',
    links:  { github: '#', live: '#' },
    accent: '#c9a84c',
  },
  {
    title:  'ChainVault DeFi',
    tag:    'Solidity · React',
    desc:   'A decentralised savings protocol built on Ethereum. Users lock tokens, earn yield, and withdraw via smart contract — no intermediaries.',
    links:  { github: '#', live: '#' },
    accent: '#9a7530',
  },
  {
    title:  'PortfolioOS',
    tag:    'React · Node.js',
    desc:   'A full-stack portfolio tracker for crypto and stock assets. Features real-time price feeds, P&L charts, and multi-wallet support.',
    links:  { github: '#', live: '#' },
    accent: '#e8c96a',
  },
  {
    title:  'DevForge API',
    tag:    'Node.js · MongoDB',
    desc:   'A robust REST API boilerplate with JWT auth, role-based access, rate limiting, and a full test suite — production-ready out of the box.',
    links:  { github: '#', live: '#' },
    accent: '#c9a84c',
  },
  {
    title:  'MarketMind',
    tag:    'Python · React',
    desc:   'A technical analysis dashboard that aggregates data from multiple exchanges, plots custom indicators, and generates signal alerts.',
    links:  { github: '#', live: '#' },
    accent: '#9a7530',
  },
  {
    title:  'PlutonUI',
    tag:    'React · Storybook',
    desc:   'A premium React component library with a dark financial aesthetic — charts, data tables, badge systems, and more. Open source.',
    links:  { github: '#', live: '#' },
    accent: '#e8c96a',
  },
]

function ProjectCard({ title, tag, desc, links, accent, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('in'), index * 80)
          obs.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )
    if (cardRef.current) obs.observe(cardRef.current)
    return () => obs.disconnect()
  }, [index])

  return (
    <article className="project-card reveal" ref={cardRef}>
      <div className="card-top">
        <span className="card-tag">{tag}</span>
        <div className="card-links">
          <a href={links.github} title="GitHub" className="card-link">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href={links.live} title="Live Demo" className="card-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
      </div>
      <h3 className="card-title" style={{ '--accent': accent }}>{title}</h3>
      <p className="card-desc">{desc}</p>
      <div className="card-bar" style={{ background: accent }} />
    </article>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        e.target.querySelectorAll('.section-eyebrow, .section-title, .projects-sub').forEach((el, i) => {
          if (e.isIntersecting) setTimeout(() => el.classList.add('in'), i * 100)
        })
      }),
      { threshold: 0.1 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef}>
      <div className="container">
        <p className="section-eyebrow reveal">Selected Work</p>
        <h2 className="section-title reveal reveal-delay-1">Projects &amp; Builds</h2>
        <p className="projects-sub reveal reveal-delay-2">
          A selection of things I've built — from trading infrastructure to full-stack web apps.
        </p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} {...p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
