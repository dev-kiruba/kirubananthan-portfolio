import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin,
  Menu, X, ExternalLink, Code2, Database, Layers3, Layout,
  Server, Sparkles, Send, CheckCircle2, AlertCircle, Terminal,
  GraduationCap, Award, BriefcaseBusiness
} from "lucide-react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { profile, skills, marquee, experience, projects, services, stats } from "./data/portfolio";
import "./index.css";

const sectionIds = ["home", "about", "skills", "experience", "projects", "services", "contact"];

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] });
    sectionIds.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function MagneticButton({ children, href, primary=false, onClick }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 }), sy = useSpring(y, { stiffness: 250, damping: 18 });
  const handle = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX-r.left-r.width/2)*0.08); y.set((e.clientY-r.top-r.height/2)*0.08);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.a href={href} onClick={onClick} onMouseMove={handle} onMouseLeave={reset}
      style={{ x:sx, y:sy }} className={`btn ${primary ? "btn-primary" : "btn-ghost"}`}>
      {children}
    </motion.a>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => { document.documentElement.style.scrollBehavior = "auto"; };
  }, []);

  const nav = (id) => { setMenu(false); document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); };

  return (
    <div className="app">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <Background />
      <header className="nav-wrap">
        <nav className="nav glass">
          <button className="brand" onClick={() => nav("home")} aria-label="Go home">
            <span className="brand-mark">&lt;/&gt;</span>
            <span>KR<span className="brand-dot">.</span></span>
          </button>
          <div className={`nav-links ${menu ? "open" : ""}`}>
            {sectionIds.map(id => (
              <button key={id} className={active===id ? "active" : ""} onClick={() => nav(id)}>
                {id}
              </button>
            ))}
          </div>
          <a className="nav-cta" href={`mailto:${profile.email}`}>Let's Talk <ArrowUpRight size={15}/></a>
          <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">
            {menu ? <X/> : <Menu/>}
          </button>
        </nav>
      </header>

      <main>
        <Hero nav={nav}/>
        <TechMarquee/>
        <About/>
        <Skills/>
        <Experience/>
        <Projects/>
        <Services/>
        <Contact/>
      </main>
      <Footer nav={nav}/>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-layer" aria-hidden="true">
      <div className="noise"/>
      <div className="grid"/>
      <div className="orb orb-one"/>
      <div className="orb orb-two"/>
      <div className="orb orb-three"/>
      <div className="scanline"/>
    </div>
  );
}

function Hero({nav}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start","end start"] });
  const y = useTransform(scrollYProgress, [0,1], [0,120]);
  const opacity = useTransform(scrollYProgress, [0,0.85], [1,0]);

  return (
    <section id="home" className="hero section" ref={ref}>
      <motion.div className="hero-inner" style={{y, opacity}}>
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.15}}>
            <span className="status-dot"/> AVAILABLE FOR IMMEDIATE JOINING
          </motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.25,duration:.7}}>
            Building <span className="gradient-text">digital systems</span><br/>
            that feel as good as they work.
          </motion.h1>
          <motion.p className="hero-lead" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.4}}>
            {profile.tagline} I turn product ideas into reliable full-stack experiences.
          </motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.55}}>
            <MagneticButton primary href="#projects">Explore My Work <ArrowUpRight size={18}/></MagneticButton>
            <MagneticButton href="#contact">Let's Connect <Mail size={17}/></MagneticButton>
          </motion.div>
          <motion.div className="hero-meta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.75}}>
            <span><MapPin size={15}/> {profile.location}</span>
            <span className="meta-sep">•</span>
            <span><Code2 size={15}/> Python · FastAPI · Django · React · PostgreSQL · MySQL</span>
          </motion.div>
        </div>
        <HeroVisual/>
      </motion.div>
      <button className="scroll-cue" onClick={() => nav("about")}><span>SCROLL TO EXPLORE</span><ArrowDown size={17}/></button>
    </section>
  );
}

function HeroVisual() {
  return (
    <motion.div className="profile-panel" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{delay:.35,duration:.7,ease:"easeOut"}}>
      <div className="profile-panel-top"><span>01 / PROFILE</span><b><i/> OPEN TO WORK</b></div>
      <div className="profile-photo-wrap"><img src="/profile.jpg" alt="Kirubananthan Ravichandran" className="profile-photo"/></div>
      <div className="profile-name-kicker">HELLO, I'M</div>
      <h2>{profile.name}</h2>
      <p className="profile-role">{profile.title}</p>
      <div className="profile-details">
        <div><small>BASED IN</small><strong>{profile.location}</strong></div>
        <div><small>EXPERIENCE</small><strong>1 Year</strong></div>
        <div><small>STATUS</small><strong>Immediate Joiner</strong></div>
      </div>
      <div className="profile-stack"><small>CORE STACK</small><div><span>Python</span><span>FastAPI</span><span>Django</span><span>React.js</span><span>PostgreSQL</span><span>MySQL</span></div></div>
      <div className="profile-panel-footer"><small>AVAILABLE FOR FULL-TIME ROLES</small><a href={`mailto:${profile.email}`}>CONTACT <ArrowUpRight size={14}/></a></div>
    </motion.div>
  );
}

function TechMarquee() {
  const row = [...marquee, ...marquee];
  const techIcons = {
    Python: "https://cdn.simpleicons.org/python/3776AB",
    FastAPI: "https://cdn.simpleicons.org/fastapi/009688",
    Django: "https://cdn.simpleicons.org/django/44B78B",
    "React.js": "https://cdn.simpleicons.org/react/61DAFB",
    JavaScript: "https://cdn.simpleicons.org/javascript/F7DF1E",
    PostgreSQL: "https://cdn.simpleicons.org/postgresql/4169E1",
    MySQL: "https://cdn.simpleicons.org/mysql/4479A1",
    SQLAlchemy: "https://cdn.simpleicons.org/sqlalchemy/D71F00",
    Pydantic: "https://cdn.simpleicons.org/pydantic/E92063",
    "REST APIs": "https://cdn.simpleicons.org/swagger/85EA2D",
    Git: "https://cdn.simpleicons.org/git/F05032",
    GitHub: "https://cdn.simpleicons.org/github/FFFFFF",
    PyTest: "https://cdn.simpleicons.org/pytest/0A9EDC",
    Postman: "https://cdn.simpleicons.org/postman/FF6C37",
  };

  return (
    <section className="marquee-section">
      <div className="marquee-shell">
        <div className="marquee-label"><span>TECH STACK</span></div>
        <div className="marquee-mask">
          <div className="marquee-track">
            {row.map((tech, index) => (
              <span className="tech-marquee-item" key={`${tech}-${index}`}>
                <span className="tech-marquee-icon">
                  {techIcons[tech] ? <img src={techIcons[tech]} alt="" loading="lazy" /> : <span>•</span>}
                </span>
                <span>{tech}</span>
                <b>✦</b>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({kicker,title,description}) {
  return (
    <motion.div className="section-heading" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.6}}>
      <span className="section-kicker">{kicker}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <SectionHeading kicker="01 — ABOUT" title={<>Engineer with a <span className="gradient-text">product mindset.</span></>} description={profile.bio}/>
      <div className="about-grid">
        <motion.div className="about-copy glass" initial={{opacity:0,x:-35}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
          <div className="quote-mark">“</div>
          <p>{profile.about}</p>
          <p>{profile.about2}</p>
          <div className="education-pill">
            <GraduationCap size={20}/>
            <div><strong>Diploma — Electronics & Communication Engineering</strong><small>VSVN College · 2021–2023 · CGPA 9.53/10</small></div>
          </div>
        </motion.div>
        <div className="stats-grid">
          {stats.map(([num,label],i)=>(
            <motion.div className="stat-card glass" key={label} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}>
              <strong>{num}</strong><span>{label}</span>
            </motion.div>
          ))}
          <motion.div className="award-card glass">
            <Award size={24}/>
            <div><strong>Silver Medalist</strong><span>Academic Studies · VSVN College</span></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const groups = [
    ["Languages", skills.languages, Code2],
    ["Frontend", skills.frontend, Layout],
    ["Backend", skills.backend, Server],
    ["Databases", skills.databases, Database],
    ["DevOps & Cloud", skills.devops, Layers3],
    ["Testing & Tools", [...new Set([...skills.testing, ...skills.tools])], Terminal]
  ];
  return (
    <section id="skills" className="section">
      <SectionHeading kicker="02 — TOOLKIT" title={<>My <span className="gradient-text">stack</span> in motion.</>} description="A practical toolkit for turning requirements into reliable, production-ready applications."/>
      <div className="skills-grid">
        {groups.map(([title,items,Icon],i)=>(
          <motion.div className="skill-group glass" key={title} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}>
            <div className="skill-head"><span><Icon size={18}/></span><h3>{title}</h3></div>
            <div className="skill-tags">{items.map(s=><span key={s}>{s}</span>)}</div>
          </motion.div>
        ))}
      </div>
      <div className="ai-row">
        <Sparkles size={18}/><span>AI Productivity</span>
        {skills.ai.map(x=><b key={x}>{x}</b>)}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section experience">
      <SectionHeading kicker="03 — EXPERIENCE" title={<>Where <span className="gradient-text">engineering</span> meets impact.</>}/>
      <motion.div className="timeline-item glass" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <div className="timeline-marker"><BriefcaseBusiness size={19}/></div>
        <div className="timeline-main">
          <div className="role-top"><div><span className="role-company">{experience.company}</span><h3>{experience.role}</h3></div><span className="duration">{experience.duration}</span></div>
          <div className="experience-columns">
            <div><h4>Responsibilities</h4><ul>{experience.responsibilities.map(x=><li key={x}>{x}</li>)}</ul></div>
            <div><h4>Highlights</h4><ul>{experience.achievements.map(x=><li key={x}>{x}</li>)}</ul></div>
          </div>
          <div className="tech-line">{experience.technologies.map(t=><span key={t}>{t}</span>)}</div>
        </div>
      </motion.div>
    </section>
  );
}

function ProjectCard({project,index}) {
  return <motion.article className={`project-card glass ${project.accent}`} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65,delay:index*.1}}>
    <div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.label}</span></div>
    <div className="project-visual">
      <img className="project-image" src={project.image} alt={`${project.name} project preview`}/>
      <div className="project-image-overlay"/>
      <div className="project-popup">
        <a href={project.live} target="_blank" rel="noreferrer">LIVE DEMO <ExternalLink size={14}/></a>
        <a href={project.github} target="_blank" rel="noreferrer">GITHUB <Github size={14}/></a>
      </div>
      <span className="project-floating">{project.tech[1]}</span>
    </div>
    <span className="project-label">{project.label}</span><h3>{project.name}</h3><p>{project.description}</p>
    <div className="feature-list">{project.features.map(x=><span key={x}>✓ {x}</span>)}</div>
    <div className="project-bottom">
      <div className="project-tech">{project.tech.map(t=><span key={t}>{t}</span>)}</div>
      <div className="project-links">
        <a href={project.live} target="_blank" rel="noreferrer" className="project-link">Live Demo <ExternalLink size={14}/></a>
        <a href={project.github} target="_blank" rel="noreferrer" className="project-link repo-link"><Github size={14}/> Repo</a>
      </div>
    </div>
  </motion.article>;
}

function Projects() {
  return <section id="projects" className="section projects"><SectionHeading kicker="04 — SELECTED WORK" title={<>Things I've <span className="gradient-text">built.</span></>} description="From job-search workflows to recruiter tooling and financial APIs — each project is designed around real product problems."/><div className="projects-grid">{projects.map((p,i)=><ProjectCard project={p} index={i} key={p.name}/>)}</div></section>;
}

function Services() {
  const icons = {layers:Layers3,api:Code2,database:Database,layout:Layout};
  return (
    <section id="services" className="section">
      <SectionHeading kicker="05 — SERVICES" title={<>What I can <span className="gradient-text">build for you.</span></>}/>
      <div className="services-grid">
        {services.map((s,i)=>{const Icon=icons[s.icon];return <motion.div className="service-card glass" key={s.title} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}>
          <span className="service-icon"><Icon/></span><span className="service-no">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><ArrowUpRight className="service-arrow"/>
        </motion.div>})}
      </div>
      <div className="deployment-note glass"><span><Sparkles size={18}/></span><div><strong>Production-ready mindset</strong><p>Built, tested and deployed applications across Render, Vercel and Netlify with clean Git workflows.</p></div></div>
    </section>
  );
}

function Contact() {
  const [form,setForm]=useState({name:"",email:"",subject:"",message:""});
  const submit=(e)=>{
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };
  return (
    <section id="contact" className="section contact">
      <SectionHeading kicker="06 — CONTACT" title={<>Have an idea? <span className="gradient-text">Let's build it.</span></>} description="I’m an immediate joiner and open to building thoughtful full-stack products with ambitious teams."/>
      <div className="contact-grid">
        <div className="contact-info">
          <a href={`mailto:${profile.email}`} className="contact-item glass"><span><Mail/></span><div><small>Email</small><strong>{profile.email}</strong></div><ArrowUpRight/></a>
          <a href={`tel:+917010694384`} className="contact-item glass"><span><Phone/></span><div><small>Phone</small><strong>{profile.phone}</strong></div><ArrowUpRight/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-item glass"><span><Linkedin/></span><div><small>LinkedIn</small><strong>Kiruba Ravichandran</strong></div><ArrowUpRight/></a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="contact-item glass"><span><Github/></span><div><small>GitHub</small><strong>dev-kiruba</strong></div><ArrowUpRight/></a>
        </div>
        <motion.form className="contact-form glass" onSubmit={submit} initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
          <div className="form-row"><label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label><label>Email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label></div>
          <label>Subject<input required value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="What are we building?"/></label>
          <label>Message<textarea required rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me a little about your project..."/></label>
          <button className="send-btn" type="submit">Open Email <Send size={17}/></button>
          <div className="email-note"><Mail size={15}/> Your default email app will open with the message ready to send.</div>
        </motion.form>
      </div>
    </section>
  );
}

function Footer({nav}) {
  return <footer className="footer">
    <div className="footer-top">
      <button className="brand" onClick={()=>nav("home")}><span className="brand-mark">&lt;/&gt;</span><span>KR<span className="brand-dot">.</span></span></button>
      <p>Designed & engineered with Python, React and a little obsession for details.</p>
      <div className="footer-social"><a href={profile.github} target="_blank" rel="noreferrer"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/></a><a href={`mailto:${profile.email}`}><Mail/></a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Kirubananthan Ravichandran</span><span>Python Full Stack Developer · Chennai, India</span><button onClick={()=>nav("home")}><ArrowUp size={15}/> Back to top</button></div>
  </footer>;
}

createRoot(document.getElementById("root")).render(<App />);
