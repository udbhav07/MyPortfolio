import projects from '../data/projects.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Projects.css'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading index="03" title="Projects" />
        <div className="project-grid">
          {projects.map((project) => (
            <article className="card project-card" key={project.name}>
              <div className="project-body">
                <h3>{project.name}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <ul className="project-points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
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
          ))}
        </div>
      </div>
    </section>
  )
}
