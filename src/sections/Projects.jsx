import { useState } from 'react'
import projects from '../data/projects.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Projects.css'

// A project with this many highlights or fewer shows them in full — there's
// nothing to gain by hiding two sentences. Past it, each highlight starts
// collapsed to its heading.
const AUTO_SHOW_LIMIT = 4

// On a card long enough to collapse, this many points still start open, so it
// says something at a glance instead of presenting a wall of shut headings.
const DEFAULT_OPEN_COUNT = 3

// One highlight. It owns its own open/closed state, so opening this point
// leaves every other point on the card exactly as it was. `startsOpen` is read
// only on the first render — after that the point is whatever the reader last
// set it to, so an opening point can still be closed again.
function ProjectPoint({ point, contentId, isAlwaysOpen, startsOpen }) {
  const [isOpen, setIsOpen] = useState(startsOpen)
  const isContentVisible = isAlwaysOpen || isOpen

  return (
    <li className={isContentVisible ? 'open' : ''}>
      {isAlwaysOpen ? (
        <strong className="point-heading">{point.heading}</strong>
      ) : (
        <button
          type="button"
          className="point-heading point-toggle"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        >
          <span>{point.heading}</span>
          <span className="toggle-caret" aria-hidden="true">
            ▾
          </span>
        </button>
      )}

      {/* stays mounted so the open/close can animate; CSS hides it */}
      <div className="point-collapse" id={contentId}>
        <p className="point-content">{point.content}</p>
      </div>
    </li>
  )
}

function ProjectCard({ project, isFeatured }) {
  // short lists are shown in full; long ones collapse point by point
  const isAlwaysOpen = project.points.length <= AUTO_SHOW_LIMIT

  // each point's content needs a stable id for its button's aria-controls
  const cardId = project.name.toLowerCase().replace(/\s+/g, '-')

  return (
    <article className={`card project-card ${isFeatured ? 'featured' : ''}`}>
      <div className="project-body">
        <h3>{project.name}</h3>
        <p className="project-subtitle">{project.subtitle}</p>

        {/* every point is a {heading, content} pair — see projects.json */}
        <ul className="project-points">
          {project.points.map((point, index) => (
            <ProjectPoint
              key={point.heading}
              point={point}
              contentId={`${cardId}-point-${index}`}
              isAlwaysOpen={isAlwaysOpen}
              startsOpen={index < DEFAULT_OPEN_COUNT}
            />
          ))}
        </ul>
      </div>

      <footer className="project-footer">
        <div className="chip-row">
          {project.stack.map((tech) => (
            <span className="chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>
        {(project.link || project.github) && (
          <div className="project-links">
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">
                Live ↗
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">
                Code ↗
              </a>
            )}
          </div>
        )}
      </footer>
    </article>
  )
}

export default function Projects() {
  // display order is the order in projects.json — that array is the priority
  // list. "featured" only decides which cards get the full-width treatment.
  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading index="03" title="Projects" />

        {/* featured cards sit outside .project-grid on purpose: a full-width
            item inside it would occupy every auto-fit track, stopping the
            empty ones collapsing and squashing the row below to 1/3 width */}
        {featuredProjects.length > 0 && (
          <div className="project-featured">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.name} project={project} isFeatured />
            ))}
          </div>
        )}

        <div className="project-grid">
          {otherProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
