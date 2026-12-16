import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Story from './components/Story.jsx'
import Experience from './components/Experience.jsx'
import Workflow from './components/Workflow.jsx'
import Projects from './components/Projects.jsx'
import Achievements from './components/Achievements.jsx'
import Skills from './components/Skills.jsx'
import Marquee from './components/Marquee.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  const [progress, setProgress] = useState(0)
  useReveal()

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? h.scrollTop / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Experience />
        <Workflow />
        <Projects />
        <Achievements />
        <Skills />
        <Marquee />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
