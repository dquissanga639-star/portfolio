import { useState } from 'react'
import { profile } from '../data/profile'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contato" className="section contact">
      <div className="contact__aura" aria-hidden="true" />

      <div className="container">
        <div className="section-head reveal">
          <p className="section-tag">
            <span className="section-index">/04</span>
            Contato
          </p>
          <h2 className="contact__title">
            Vamos construir
            <br />
            <span className="outline-text">o futuro</span>
            <span className="contact__dot">.</span>
          </h2>
        </div>

        <div className="contact__grid">
          <div className="contact__copy reveal" style={{ '--d': 1 }}>
            <p>
              Tem um projeto, uma vaga ou uma ideia que precisa sair do papel?
              Meu inbox está aberto — e eu respondo rápido.
            </p>

            <div className="contact__mail">
              <a className="contact__email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={copyEmail}
                aria-live="polite"
              >
                {copied ? 'copiado ✓' : 'copiar'}
              </button>
            </div>

            <p className="contact__note">
              <span className="status-dot" /> Resposta em até 24h úteis
            </p>
          </div>

          <ul className="contact__socials reveal" style={{ '--d': 2 }}>
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  {...(social.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="social-label">{social.label}</span>
                  <span className="social-handle">{social.handle}</span>
                  <span className="social-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
