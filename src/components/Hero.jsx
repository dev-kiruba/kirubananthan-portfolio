import { ArrowRight } from 'lucide-react'
import { STATS } from '../data.js'

export default function Hero() {
  const jump = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <section className="hero container" id="top">
      <div className="hero-visual">
        <div className="watermark" aria-hidden="true">KIRUBA</div>
        <div className="glow" />
        <div className="ring ring-dashed"><span className="dot dot-blue" /></div>
        <div className="ring ring-gold"><span className="dot dot-gold" /></div>
        <svg className="links" viewBox="0 0 1197 572" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 215 232 C 300 236, 420 260, 507 292" />
          <path d="M 240 468 C 340 450, 440 425, 522 404" />
          <path d="M 982 201 C 900 215, 780 240, 699 279" />
          <path d="M 957 438 C 880 430, 760 405, 672 385" />
        </svg>
        <img className="portrait" src="/images/kiruba-cutout.png" alt="Kirubananthan Ravichandran" />
        {STATS.map((s) => (
          <div key={s.key} className={`stat-card ${s.key}`}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="hero-row">
        <h1 className="hero-name">Kirubananthan <span>Ravichandran</span></h1>
        <div className="hero-tag">
          <p className="lead">I build GenAI assistants that route real service work.</p>
          <p className="sub">AI Engineer · RAG · Multi-agent · Python backends · Chennai</p>
        </div>
        <div className="hero-cta">
          <a href="#contact" className="btn btn-primary" onClick={(e) => jump(e, 'contact')}>Hire Kiruba <ArrowRight size={16} /></a>
          <a href="#systems" className="btn-link" onClick={(e) => jump(e, 'systems')}>See the systems</a>
        </div>
      </div>
    </section>
  )
}
