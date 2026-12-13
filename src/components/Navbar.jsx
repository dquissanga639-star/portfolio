import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const links = [
  { id: 'sobre', href: '#sobre', label: 'Sobre' },
  { id: 'stack', href: '#stack', label: 'Stack' },
  { id: 'projetos', href: '#projetos', label: 'Projetos' },
  { id: 'contato', href: '#contato', label: 'Contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="nav__logo" href="#top" aria-label="Voltar ao início">
        <span className="logo-mark logo-mark--photo" aria-hidden="true">
          <img src="/domingas.jpg" alt="" />
        </span>
        <span className="logo-text">
          {profile.name}
          <small>// full-stack</small>
        </span>
      </a>

      <nav className="nav__links" aria-label="Navegação principal">
        {links.map((link, index) => (
          <a
            key={link.id}
            href={link.href}
            className={active === link.id ? 'is-active' : ''}
          >
            <span className="nav__num">{`0${index + 1}`}</span>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="nav__right">
        <span className="nav__status">
          <span className="status-dot" />
          online
        </span>
        <a className="btn btn--sm btn--primary nav__cta" href="#contato">
          Vamos conversar
        </a>
        <button
          type="button"
          className={`nav__burger ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Menu mobile">
          {links.map((link, index) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ '--i': index }}
              tabIndex={open ? 0 : -1}
            >
              <span>{`0${index + 1}`}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
            {profile.email}
          </a>
          <p>{profile.location}</p>
        </div>
      </div>
    </header>
  )
}
