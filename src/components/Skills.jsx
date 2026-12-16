import { SKILLS } from '../data.js'

export default function Skills() {
  return (
    <section className="section container" id="skills">
      <div className="reveal">
        <p className="eyebrow">Toolkit</p>
        <h2 className="h2">Skills, measured by where they shipped</h2>
      </div>
      <div className="skill-grid">
        {SKILLS.map((g) => (
          <div key={g.title} className="skill-col reveal">
            <h3 className="skill-title"><i style={{ background: g.color }} />{g.title}</h3>
            {g.rows.map(([name, note, pct]) => (
              <div key={name} className="skill-row">
                <div className="skill-meta"><span>{name}</span><small>{note}</small></div>
                <div className="bar"><div className="bar-fill" style={{ '--w': pct + '%', background: g.color }} /></div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="body note">Bar length shows how often each tool appears across the roles and projects above. It is not a self-rating.</p>
    </section>
  )
}
