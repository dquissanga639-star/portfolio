import { useEffect, useRef } from 'react'
import Scene3D from './Scene3D'
import { profile, stats } from '../data/profile'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return undefined

    const onMove = (event) => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      el.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    return () => el.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero__scene" aria-hidden="true">
        <Scene3D />
      </div>
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="hero__hud hero__hud--left" aria-hidden="true">
        <span>SYS.RENDER</span>
        <span>WEBGL2 // ACTIVE</span>
      </div>
      <div className="hero__hud hero__hud--right" aria-hidden="true">
        <span>LAT -8.83</span>
        <span>LON 13.23</span>
      </div>

      <div className="container hero__inner">
        <p className="hero__kicker">
          <span className="status-dot" />
          {profile.available ? 'Disponível para novos projetos' : 'Ocupado no momento'}
          <span className="hero__loc">
            <span className="kicker-sep">//</span>
            {profile.location}
          </span>
        </p>

        <h1
          className={`hero__title ${profile.name.length > 12 ? 'hero__title--long' : ''}`}
          aria-label={profile.name}
        >
          <span className="glitch" data-text={profile.name} aria-hidden="true">
            {profile.name}
          </span>
        </h1>

        <p className="hero__role">
          <span className="role-bracket">[</span>
          {profile.role}
          <span className="role-bracket">]</span>
          <span className="role-sep">/</span>
          WebGL &amp; Interfaces
        </p>

        <p className="hero__desc">{profile.tagline}</p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#projetos">
            Ver projetos <span aria-hidden="true">↘</span>
          </a>
          <a className="btn btn--ghost" href="#contato">
            Falar comigo
          </a>
        </div>

        <ul className="hero__stats">
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <a className="hero__scroll" href="#sobre" aria-label="Rolar para a seção sobre">
        <span>scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}
