import { useRef } from 'react'
import SectionHeader from './SectionHeader'
import { projects } from '../data/profile'

function ProjectCard({ project, index }) {
  const cardRef = useRef(null)

  const onPointerMove = (event) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5

    card.style.setProperty('--ry', `${px * 5}deg`)
    card.style.setProperty('--rx', `${-py * 5}deg`)
    card.style.setProperty('--mx', `${(px + 0.5) * 100}%`)
    card.style.setProperty('--my', `${(py + 0.5) * 100}%`)
  }

  const onPointerLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--ry', '0deg')
    card.style.setProperty('--rx', '0deg')
  }

  return (
    <article
      ref={cardRef}
      className={`project reveal ${index === 0 ? 'project--wide' : ''}`}
      style={{
        '--accent': project.accent,
        '--accent-2': project.accent2,
        '--d': index,
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="project__visual" aria-hidden="true">
        <div className="project__grid" />
        <span className="project__num">{project.id}</span>
        <span className="project__orb" />
        <span className="project__scan" />
        <span className="project__meta">{project.meta}</span>

        <div className="project__win">
          <span className="project__win-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="project__win-url">{project.title.toLowerCase()}.dev</span>
        </div>
      </div>

      <div className="project__body">
        <p className="project__subtitle">{project.subtitle}</p>
        <h3 className="project__title">{project.title}</h3>
        <p className="project__desc">{project.description}</p>

        <ul className="project__tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <a
          className="project__link"
          href={project.link}
          target="_blank"
          rel="noreferrer"
        >
          Ver case <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projetos" className="section projects">
      <div className="container">
        <SectionHeader
          index="03"
          label="Projetos"
          title={
            <>
              Trabalho <span className="text-gradient">selecionado</span>
            </>
          }
        />

        <p className="projects__intro reveal">
          Uma seleção de produtos onde design, engenharia e performance trabalham juntos.
          Projetos reais, resultados reais.
        </p>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="projects__more reveal">
          <a
            className="text-link"
            href="https://github.com/seu-usuario"
            target="_blank"
            rel="noreferrer"
          >
            Ver todos os repositórios <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
