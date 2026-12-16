import { CONTACT } from '../data.js'

export default function Contact() {
  return (
    <section className="section container contact" id="contact">
      <div className="contact-left reveal">
        <p className="eyebrow">Contact</p>
        <h2 className="h2 mega">Building <span>AI agents</span>? Let's talk.</h2>
        <p className="body">I'm open to AI Engineer and GenAI developer roles, from Chennai or with remote teams.</p>
        <a className="talk" href="mailto:kirubananthan.grd@gmail.com">
          <img src="/images/kiruba-portrait.jpg" alt="" />
          <div><strong>Talk to Kiruba</strong><span>AI Engineer · Chennai, India</span></div>
        </a>
      </div>
      <div className="terminal reveal">
        <div className="term-bar"><i className="d1" /><i /><i /><span>kiruba@chennai: ~/contact</span></div>
        <div className="term-body">
          {CONTACT.map(([k, v, href]) => (
            <p key={k}><b>$ {k}</b>{href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{v}</a> : <span>{v}</span>}</p>
          ))}
          <p><b>$</b><span className="cursor" /></p>
        </div>
      </div>
    </section>
  )
}
