import { EXPERIENCE } from '../data.js'

export default function Experience() {
  return (
    <section className="section container" id="work">
      <div className="reveal">
        <p className="eyebrow">Experience</p>
        <h2 className="h2">Two teams, two global clients</h2>
      </div>
      <div className="exp-grid">
        {EXPERIENCE.map((e, i) => (
          <article key={e.title + e.date} className="exp-card reveal" style={{ transitionDelay: `${i * 90}ms` }}>
            <p className="exp-date">{e.date}</p>
            <h3 className="exp-title">{e.title}</h3>
            <p className="exp-sub">{e.sub}</p>
            <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
