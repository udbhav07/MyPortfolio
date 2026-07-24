import experience from '../data/experience.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Experience.css'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading index="02" title="Experience" />
        <div className="exp-timeline">
          {experience.map((exp) => (
            <article className="card exp-card" key={exp.company + exp.period}>
              <header className="exp-header">
                <div>
                  <h3>
                    {exp.role} <span className="exp-at gradient-text">@ {exp.company}</span>
                  </h3>
                  <p className="exp-team">{exp.team}</p>
                </div>
                <div className="exp-meta">
                  <span>{exp.period}</span>
                  <span>{exp.location}</span>
                </div>
              </header>

              <div className="chip-row exp-stack">
                {exp.stack.map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="exp-highlights">
                {exp.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {exp.certificate && (
                <a
                  className="exp-cert"
                  href={exp.certificate}
                  target="_blank"
                  rel="noreferrer"
                >
                  View internship certificate ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
