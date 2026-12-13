import SectionHeader from './SectionHeader'
import { profile } from '../data/profile'

const terminalLines = [
  { prompt: '~/portfolio', command: 'whoami', output: 'domingas-quissanga — full-stack developer' },
  { prompt: '~/portfolio', command: 'stack --now', output: 'c · unix · react · node · postgres · docker' },
  { prompt: '~/portfolio', command: 'ls interesses/', output: 'sistemas/ webgl/ arquitetura/ design-systems/' },
  { prompt: '~/portfolio', command: 'cat escola42', output: 'órbita 01 → órbita 05 concluídas' },
  { prompt: '~/portfolio', command: 'status', output: 'disponível para novos projetos', ok: true },
]

export default function About() {
  return (
    <section id="sobre" className="section about">
      <div className="container">
        <SectionHeader
          index="01"
          label="Sobre"
          title={
            <>
              Por trás do <span className="text-gradient">código</span>
            </>
          }
        />

        <div className="about__grid">
          <div className="about__copy reveal" style={{ '--d': 1 }}>
            <p className="about__lead">
              Desenvolvedora full-stack com foco em produtos que unem engenharia sólida
              e experiências visuais memoráveis.
            </p>
            <p>
              Na Escola 42, concluí todos os projetos da órbita 1 à órbita 5 — de C e
              algoritmos a sistemas, redes e desenvolvimento web. Hoje construo
              aplicações completas, do banco de dados ao último pixel, com código limpo
              e performance como prioridade.
            </p>
            <p>
              Quando não estou escrevendo código, provavelmente estou explorando shaders,
              estudando arquitetura de software ou perdida em algum rabbit hole de WebGL.
            </p>

            <ul className="about__facts">
              <li>
                <span>nome</span>
                <strong>{profile.name}</strong>
              </li>
              <li>
                <span>base</span>
                <strong>{profile.location}</strong>
              </li>
              <li>
                <span>foco</span>
                <strong>Sistemas + Web</strong>
              </li>
              <li>
                <span>status</span>
                <strong className="is-ok">
                  <span className="status-dot" /> disponível
                </strong>
              </li>
            </ul>

            <a className="text-link" href="#stack">
              Ver stack completa <span aria-hidden="true">→</span>
            </a>
          </div>

          <figure className="portrait reveal" style={{ '--d': 2 }}>
            <span className="portrait__aura" aria-hidden="true" />
            <div className="portrait__stage">
              <span className="portrait__ring portrait__ring--a" aria-hidden="true" />
              <span className="portrait__ring portrait__ring--b" aria-hidden="true" />
              <span className="portrait__floor" aria-hidden="true" />
              <img
                className="portrait__cutout"
                src="/domingas-cutout.webp"
                alt="Retrato de Domingas Quissanga"
                fetchPriority="high"
                onError={(event) => {
                  const img = event.currentTarget
                  img.closest('.portrait')?.classList.add('is-fallback')
                  img.src = '/domingas.jpg'
                }}
              />
              <span className="portrait__scan" aria-hidden="true" />
              <span className="portrait__badge">
                <span className="status-dot" /> disponível para projetos
              </span>
            </div>
            <figcaption className="portrait__caption">
              <span className="portrait__tag">// retrato</span>
              <strong>{profile.name}</strong>
              <small>
                {profile.role} · {profile.location}
              </small>
            </figcaption>
          </figure>
        </div>

        <div className="terminal terminal--wide reveal" style={{ '--d': 3 }}>
          <div className="terminal__bar">
            <span className="terminal__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="terminal__path">~/portfolio — zsh</span>
            <span className="terminal__tag">UTF-8</span>
          </div>

          <div className="terminal__body">
            {terminalLines.map((line, index) => (
              <div className="terminal__line" key={line.command} style={{ '--i': index }}>
                <p className="terminal__cmd">
                  <span className="terminal__prompt">{line.prompt}</span>
                  <span className="terminal__symbol">$</span>
                  <span>{line.command}</span>
                </p>
                <p className={`terminal__out ${line.ok ? 'is-ok' : ''}`}>
                  {line.ok && <span className="status-dot" />}
                  {line.output}
                </p>
              </div>
            ))}
            <p className="terminal__cursor-line">
              <span className="terminal__prompt">~/portfolio</span>
              <span className="terminal__symbol">$</span>
              <span className="terminal__cursor" aria-hidden="true" />
            </p>
          </div>

          <div className="terminal__corner" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
