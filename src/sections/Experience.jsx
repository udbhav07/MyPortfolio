import { useState } from 'react'
import experience from '../data/experience.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Experience.css'

// A role can carry six or more highlights, which on a phone turns one card
// into most of the page. Show enough to judge the role by, hide the rest.
const VISIBLE_HIGHLIGHTS = 3

function Highlights({ points }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const hasHiddenPoints = points.length > VISIBLE_HIGHLIGHTS
  // the extras are unmounted rather than hidden with CSS, so the page really
  // does get shorter instead of just looking shorter
  const shownPoints =
    isExpanded || !hasHiddenPoints ? points : points.slice(0, VISIBLE_HIGHLIGHTS)

  return (
    <>
      <ul className="exp-highlights">
        {shownPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      {hasHiddenPoints && (
        <button
          type="button"
          className="exp-more"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((wasExpanded) => !wasExpanded)}
        >
          {isExpanded
            ? 'Show less'
            : `Show ${points.length - VISIBLE_HIGHLIGHTS} more`}
          <span className="exp-more-caret" aria-hidden="true">
            ▾
          </span>
        </button>
      )}
    </>
  )
}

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
                    {exp.role} <span className="exp-at accent-text">@ {exp.company}</span>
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

              <Highlights points={exp.highlights} />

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
