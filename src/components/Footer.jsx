import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-name">Abban Ebenezer Yaw</span>
          <span className="footer-alias">The Plutocrat</span>
        </div>
        <p className="footer-copy">
          © {year} — Designed &amp; built with intention.
        </p>
        <a href="#hero" className="footer-back">↑ Back to top</a>
      </div>
    </footer>
  )
}
