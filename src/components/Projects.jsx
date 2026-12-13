import { useMemo, useRef, useState } from 'react'
import SectionHeader from './SectionHeader'
import { projects } from '../data/profile'

const orbits = ['01', '02', '03', '04', '05']

function ProjectCard({ project, index, wide }) {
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
      className={`project reveal ${wide ? 'project--wide' : ''}`}
      style={{
        '--accent': project.accent,
        '--accent-2': project.accent2,
        '--d': index,
        '--i': index,
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="project__visual">
        <img
          className="project__img"
          src={project.image}
          alt={`Capa do projeto ${project.title}`}
          loading="lazy"
          decoding="async"
        />
        <span className="project__veil" aria-hidden="true" />
        <div className="project__grid" aria-hidden="true" />
        <span className="project__num" aria-hidden="true">
          {project.id}
        </span>
        <span className="project__orbit">órbita {project.orbit}</span>
        <span className="project__meta">{project.meta}</span>
        <span className="project__scan" aria-hidden="true" />

        <div className="project__win" aria-hidden="true">
          <span className="project__win-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="project__win-url">{project.title.toLowerCase()}.42</span>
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

        <a className="project__link" href={project.link} target="_blank" rel="noreferrer">
          Ver no GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filters = useMemo(
    () => [
      { id: 'all', label: 'Todas', count: projects.length },
      ...orbits.map((orbit) => ({
        id: orbit,
        label: `Órbita ${orbit}`,
        count: projects.filter((project) => project.orbit === orbit).length,
      })),
    ],
    [],
  )

  const visible = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((project) => project.orbit === filter),
    [filter],
  )

  return (
    <section id="projetos" className="section projects">
      <div className="container">
        <SectionHeader
          index="03"
          label="Projetos"
          title={
            <>
              Todo o <span className="text-gradient">percurso</span>
            </>
          }
        />

        <p className="projects__intro reveal">
          14 projetos da Escola 42, da órbita 1 à órbita 5 — de C e Unix a
          aplicações web full-stack. Filtra por órbita para explorar.
        </p>

        <div className="projects__filters reveal" role="group" aria-label="Filtrar projetos por órbita">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`projects__filter ${filter === item.id ? 'is-active' : ''}`}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              <span>{item.label}</span>
              <em>{item.count}</em>
            </button>
          ))}
        </div>

        <div className="projects__grid" key={filter}>
          {visible.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              wide={filter === 'all' && index === 0}
            />
          ))}
        </div>

        <div className="projects__more reveal">
          <a
            className="text-link"
            href="https://github.com/dquissanga639-star"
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
