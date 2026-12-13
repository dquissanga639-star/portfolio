import SectionHeader from './SectionHeader'
import { skills, tools } from '../data/profile'

const marqueeItems = [
  'React',
  'Node.js',
  'TypeScript',
  'Three.js',
  'PostgreSQL',
  'Docker',
  'WebGL',
  'Next.js',
]

export default function Skills() {
  return (
    <section id="stack" className="section skills">
      <div className="container">
        <SectionHeader
          index="02"
          label="Stack"
          title={
            <>
              Ferramentas de <span className="text-gradient">precisão</span>
            </>
          }
        />
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item}
              <i />
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="skills__grid">
          {skills.map((group, groupIndex) => (
            <article
              key={group.title}
              className="skill-card reveal"
              style={{ '--d': groupIndex }}
            >
              <header className="skill-card__head">
                <span className="skill-card__tag">{group.tag}</span>
                <h3>{group.title}</h3>
              </header>

              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <div className="skill-row">
                      <span>{item.name}</span>
                      <span className="skill-val">{item.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <i style={{ '--lvl': `${item.level}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="toolbox reveal">
          <span className="toolbox__label">// também no cinto</span>
          <ul>
            {tools.map((tool) => (
              <li key={tool} className="chip">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
