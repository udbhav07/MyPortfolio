import { useEffect, useState } from 'react'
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

// The install command, sitting beside the project name. Clicking it copies —
// an install line you can't copy is decoration, so the whole capsule is the
// button rather than a separate icon target.
function InstallCommand({ command }) {
  const [isCopied, setIsCopied] = useState(false)

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command)
      setIsCopied(true)
    } catch {
      // clipboard is blocked outside a secure context — leave the label alone
      // rather than claiming a copy that didn't happen
    }
  }

  // reset the confirmation, and cancel the timer if the card unmounts first
  useEffect(() => {
    if (!isCopied) return
    const timer = setTimeout(() => setIsCopied(false), 1600)
    return () => clearTimeout(timer)
  }, [isCopied])

  return (
    <button
      type="button"
      className="install-cmd"
      onClick={copyCommand}
      aria-label={`Copy install command: ${command}`}
    >
      <code>{command}</code>
      <span className="install-icon" aria-hidden="true">
        {isCopied ? '✓' : '⧉'}
      </span>
      <span className="install-status" role="status">
        {isCopied ? 'Copied' : ''}
      </span>
    </button>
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
        <div className="project-title-row">
          <h3>{project.name}</h3>
          {project.install && <InstallCommand command={project.install} />}
        </div>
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
        {(project.link || project.github || project.pypi) && (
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
            {project.pypi && (
              <a href={project.pypi} target="_blank" rel="noreferrer">
                PyPI ↗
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
