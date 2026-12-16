import { STORY } from '../data.js'

export default function Story() {
  return (
    <section className="section container" id="story">
      <div className="reveal">
        <p className="eyebrow">Story</p>
        <h2 className="h2">Three years, from bid data to agents</h2>
      </div>
      <ol className="story-list">
        {STORY.map((s) => (
          <li key={s.n} className="story-item reveal">
            <span className="story-num">{s.n}</span>
            <div>
              <h3 className="story-title">{s.title}</h3>
              <p className="body">{s.text}</p>
              <div className="chips">{s.tags.map((t) => <span key={t} className="chip chip-line">{t}</span>)}</div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
