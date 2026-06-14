import { useEffect, useRef, useState } from 'react'
import './Skills.css'

const tabs = [
  {
    id: 'dev', label: 'Development',
    items: [
      { name: 'HTML / CSS',       icon: '🌐', level: 95 },
      { name: 'JavaScript',       icon: '⚡', level: 90 },
      { name: 'React',            icon: '⚛️', level: 85 },
      { name: 'Node.js',          icon: '🟢', level: 80 },
      { name: 'Python',           icon: '🐍', level: 78 },
      { name: 'SQL / Databases',  icon: '🗄️', level: 75 },
      { name: 'REST APIs',        icon: '🔌', level: 88 },
      { name: 'TypeScript',       icon: '🔷', level: 72 },
    ],
  },
  {
    id: 'crypto', label: 'Crypto & Web3',
    items: [
      { name: 'Technical Analysis', icon: '📊', level: 92 },
      { name: 'DeFi Protocols',     icon: '🏦', level: 85 },
      { name: 'Smart Contracts',    icon: '📝', level: 75 },
      { name: 'Web3.js / Ethers',   icon: '🦊', level: 78 },
      { name: 'Blockchain',         icon: '🔗', level: 82 },
      { name: 'Risk Management',    icon: '📈', level: 90 },
      { name: 'Trading Bots',       icon: '🤖', level: 80 },
      { name: 'Market Psychology',  icon: '🧠', level: 88 },
    ],
  },
  {
    id: 'tools', label: 'Tools',
    items: [
      { name: 'Git / GitHub',   icon: '🐙', level: 92 },
      { name: 'Docker',         icon: '🐳', level: 70 },
      { name: 'Linux / CLI',    icon: '🖥️', level: 82 },
      { name: 'Figma',          icon: '🎨', level: 75 },
      { name: 'AWS / Cloud',    icon: '☁️', level: 68 },
      { name: 'CI/CD',          icon: '⚙️', level: 72 },
      { name: 'Jest / Testing', icon: '🧪', level: 76 },
      { name: 'Web Security',   icon: '🔒', level: 74 },
    ],
  },
  {
    id: 'ai', label: 'AI & ML',
    items: [
      { name: 'Prompt Engineering',  icon: '✨', level: 90 },
      { name: 'LLM Integration',     icon: '🤖', level: 85 },
      { name: 'AI Agents',           icon: '🧠', level: 80 },
      { name: 'Python / ML Libs',    icon: '🐍', level: 78 },
      { name: 'OpenAI / Anthropic',  icon: '⚡', level: 88 },
      { name: 'RAG & Embeddings',    icon: '🔍', level: 75 },
      { name: 'AI-Assisted Dev',     icon: '💡', level: 92 },
      { name: 'Data Pipelines',      icon: '📊', level: 72 },
    ],
  },
]

function SkillBar({ name, icon, level }) {
  const barRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && barRef.current) {
          barRef.current.style.width = `${level}%`
        }
      },
      { threshold: 0.2 }
    )
    if (barRef.current) obs.observe(barRef.current.parentElement)
    return () => obs.disconnect()
  }, [level])

  return (
    <div className="skill-row">
      <div className="skill-meta">
        <span className="skill-icon">{icon}</span>
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{level}%</span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" ref={barRef} style={{ width: 0 }} />
      </div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState('dev')
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        e.target.querySelectorAll('.reveal').forEach((el, i) => {
          if (e.isIntersecting) setTimeout(() => el.classList.add('in'), i * 100)
        })
      }),
      { threshold: 0.1 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  const current = tabs.find(t => t.id === active)

  return (
    <section id="skills" ref={sectionRef}>
      <div className="container">
        <p className="section-eyebrow reveal">Arsenal</p>
        <h2 className="section-title reveal reveal-delay-1">Skills & Stack</h2>

        <div className="skills-tabs reveal reveal-delay-2">
          {tabs.map(t => (
            <button
              key={t.id}
              className={`skill-tab ${active === t.id ? 'active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="skills-grid reveal reveal-delay-3">
          {current.items.map(item => (
            <SkillBar key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
