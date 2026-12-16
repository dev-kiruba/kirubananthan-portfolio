import { PROJECTS } from '../data.js'
import ProjectArt from './ProjectArt.jsx'

export default function Projects() {
  return (
    <section className="projects container" id="systems">
      {PROJECTS.map((p) => (
        <article key={p.title} className="project reveal">
          <div className="project-art">
            <ProjectArt kind={p.art} />
            <span className="art-label">{p.label}</span>
          </div>
          <div className="project-body">
            <p className="project-date">{p.date}</p>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-tagline">{p.tagline}</p>
            <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            <div className="outcome"><b>Outcome:</b> {p.outcome}</div>
            <div className="chips">{p.tags.map((t) => <span key={t} className="chip chip-fill">{t}</span>)}</div>
          </div>
        </article>
      ))}
    </section>
  )
}
