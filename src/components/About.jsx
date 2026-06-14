import { useEffect, useRef } from 'react'
import './About.css'

const facts = [
  { label: 'Projects Delivered', value: '20+' },
  { label: 'Years in Markets',   value: '5+'  },
  { label: 'Years Coding',       value: '3+'  },
  { label: 'Cups of Coffee',     value: '∞'   },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        e.target.querySelectorAll('.reveal').forEach((el, i) => {
          if (e.isIntersecting) {
            setTimeout(() => el.classList.add('in'), i * 100)
          }
        })
      }),
      { threshold: 0.1 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef}>
      <div className="container about-container">
        <div className="about-left reveal">
          <p className="section-eyebrow">Who I Am</p>
          <h2 className="section-title">The Man Behind<br />The Name</h2>
        </div>

        <div className="about-right">
          <div className="about-card reveal reveal-delay-1">
            <div className="about-avatar">
              <div className="avatar-ring" />
              <img src="/casa.jpg" alt="Abban Ebenezer Yaw" className="avatar-core avatar-photo" />
            </div>
            <div className="about-body">
              <p>
                I'm <strong>Abban Ebenezer Yaw</strong> — a software developer and strategic
                crypto trader from Ghana, studying at KNUST. Known in digital circles as
                <strong> The Plutocrat</strong>, I operate at the intersection of technology
                and financial intelligence.
              </p>
              <p>
                I architect web applications that perform under pressure, and I analyse
                markets with the cold precision of a strategist. Whether it's shipping clean
                code or executing a high-conviction trade, I play to win.
              </p>
              <p>
                I believe the next generation of wealth is built with code, data, and
                decentralised systems. I'm building that future, line by line.
              </p>
            </div>
          </div>

          <div className="about-facts reveal reveal-delay-2">
            {facts.map(f => (
              <div className="fact-card" key={f.label}>
                <span className="fact-value">{f.value}</span>
                <span className="fact-label">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
