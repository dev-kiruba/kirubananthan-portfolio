import { useEffect, useState } from 'react'
import { STAGES, AGENTS } from '../data.js'

export default function Workflow() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % STAGES.length), 1800)
    return () => clearInterval(id)
  }, [])
  const activeAgent = Math.min(AGENTS.length - 1, Math.round((step / (STAGES.length - 1)) * (AGENTS.length - 1)))

  return (
    <section className="section container" id="workflow">
      <div className="reveal">
        <p className="eyebrow">Signature system</p>
        <h2 className="h2">One request, five stages, six agents</h2>
        <p className="body intro">In the Intelligent Service Workforce Management System, a chat-first assistant moves each customer request through five stages. Retrieval, routing and human approval gates are built in.</p>
      </div>
      <div className="flow reveal">
        <div className="flow-track">
          {STAGES.map((s, i) => (
            <div key={s} className={`stage ${i === step ? 'on' : ''} ${i < step ? 'done' : ''}`}>
              <span className="stage-dot">{i === 0 ? <i className="stage-gold" /> : i + 1}</span>
              <span className="stage-label">{s}</span>
            </div>
          ))}
        </div>
        <div className="agents">
          <div className="agent-chips">
            {AGENTS.map((a, i) => <span key={a} className={`agent ${i === activeAgent ? 'on' : ''}`}>{a}</span>)}
          </div>
          <p>Six specialised agents coordinated on OpenClaw, escalating to human reviewers.</p>
        </div>
      </div>
    </section>
  )
}
