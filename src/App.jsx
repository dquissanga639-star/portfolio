import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useReveal from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>

      <div className="fx-grid" aria-hidden="true" />
      <div className="fx-aurora" aria-hidden="true">
        <span className="fx-aurora__blob fx-aurora__blob--rose" />
        <span className="fx-aurora__blob fx-aurora__blob--lilac" />
        <span className="fx-aurora__blob fx-aurora__blob--blue" />
      </div>
      <div className="fx-noise" aria-hidden="true" />
      <div className="fx-scanlines" aria-hidden="true" />

      <ScrollProgress />
      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />

      <div className="side-rail side-rail--left" aria-hidden="true">
        <span>System online</span>
        <i />
        <span>2026</span>
      </div>
      <div className="side-rail side-rail--right" aria-hidden="true">
        <span>Full-stack</span>
        <i />
        <span>WebGL</span>
      </div>
    </>
  )
}
