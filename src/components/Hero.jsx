import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const phrases = ['Software Developer', 'Crypto Trader', 'Web3 Builder', 'Digital Architect']

export default function Hero() {
  const canvasRef  = useRef(null)
  const [typed, setTyped]     = useState('')
  const [phrase, setPhrase]   = useState(0)
  const [deleting, setDeleting] = useState(false)

  /* typing effect */
  useEffect(() => {
    const word = phrases[phrase]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(word.slice(0, typed.length + 1))
        if (typed.length + 1 === word.length) setTimeout(() => setDeleting(true), 1800)
      } else {
        setTyped(word.slice(0, typed.length - 1))
        if (typed.length - 1 === 0) {
          setDeleting(false)
          setPhrase(p => (p + 1) % phrases.length)
        }
      }
    }, deleting ? 40 : 80)
    return () => clearTimeout(timeout)
  }, [typed, deleting, phrase])

  /* particle canvas */
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    let W, H, particles = [], animId

    const resize = () => {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * 1920,
        y: Math.random() * 1080,
        r: Math.random() * 1.2 + .2,
        vx: (Math.random() - .5) * .25,
        vy: (Math.random() - .5) * .25,
        a: Math.random() * .4 + .05,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201,168,76,${p.a})`
        ctx.fill()
      })
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d  = Math.hypot(dx, dy)
          if (d < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(201,168,76,${.08 * (1 - d / 120)})`
            ctx.lineWidth = .5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="tag-dot" />
            Available for work
          </div>

          <div className="hero-role">
            <span className="role-typed">{typed}</span>
            <span className="cursor">|</span>
          </div>

          <div className="hero-divider" />

          <h1 className="hero-name">
            <span className="hero-name-first">Abban Ebenezer</span>
            <span className="hero-name-gold"> Yaw</span>
          </h1>

          <div className="hero-alias">aka <span className="alias-text">The Plutocrat</span></div>

          <p className="hero-bio">
            Building powerful software and commanding digital markets.
            Code, capital, and conviction — that's how empires are built.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-gold">View My Work</a>
            <a href="#contact" className="btn-outline">Let's Connect</a>
          </div>

          <div className="hero-scroll-line" />
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-ring hero-photo-ring--outer" />
          <div className="hero-photo-ring hero-photo-ring--inner" />
          <img src="/casa.jpg" alt="Abban Ebenezer Yaw" className="hero-photo" />
          <div className="hero-photo-me">
            <img src="/Me.jpg" alt="Abban Ebenezer Yaw" className="hero-photo-me-img" />
          </div>
          <div className="hero-photo-badge">AEY</div>
        </div>
      </div>
    </section>
  )
}
