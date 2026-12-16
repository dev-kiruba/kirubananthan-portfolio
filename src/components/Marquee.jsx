import { TICKER } from '../data.js'

export default function Marquee() {
  const row = [...TICKER, ...TICKER]
  return (
    <div className="marquee" aria-label="Technologies">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div className="marquee-set" key={k} aria-hidden={k === 1}>
            {row.map((t, i) => <span key={k + t + i}><b>✦</b>{t}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
