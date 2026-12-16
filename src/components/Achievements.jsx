import { useEffect, useRef, useState } from 'react'
import { RESULTS } from '../data.js'

function Counter({ to }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1200)
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{n}</span>
}

export default function Achievements() {
  return (
    <section className="results" id="results">
      <svg className="results-art" viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="1.2">
        <circle cx="200" cy="200" r="190" /><circle cx="200" cy="200" r="120" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * Math.PI) / 4 + 0.2
          return <line key={i} x1={200 + Math.cos(a) * 120} y1={200 + Math.sin(a) * 120} x2={200 + Math.cos(a) * 190} y2={200 + Math.sin(a) * 190} />
        })}
        {Array.from({ length: 4 }).map((_, i) => {
          const a = (i * Math.PI) / 2 + 0.7
          return <line key={'c' + i} x1="200" y1="200" x2={200 + Math.cos(a) * 190} y2={200 + Math.sin(a) * 190} />
        })}
      </svg>
      <div className="container">
        <div className="reveal">
          <p className="eyebrow gold nodash">Results on record</p>
          <h2 className="h2 white">Numbers taken from shipped work</h2>
        </div>
        <div className="result-grid">
          {RESULTS.map((r, i) => (
            <div key={r.label} className="result-card reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="result-num"><Counter to={r.value} />{r.pct && <em>%</em>}</div>
              <p className="result-label">{r.label}</p>
              <p className="result-sub">{r.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
