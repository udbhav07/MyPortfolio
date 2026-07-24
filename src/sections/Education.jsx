import education from '../data/education.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Education.css'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading index="01" title="Education" />
        {education.map((edu) => (
          <article className="card edu-card" key={edu.institution}>
            <div className="edu-top">
              <div>
                <h3>{edu.institution}</h3>
                <p className="edu-degree">{edu.degree}</p>
              </div>
              <div className="edu-meta">
                <span className="edu-gpa gradient-text">CGPA {edu.gpa}</span>
                <span className="edu-period">{edu.period}</span>
              </div>
            </div>
            <p className="edu-course-label">Relevant coursework</p>
            <div className="chip-row">
              {edu.coursework.map((course) => (
                <span className="chip" key={course}>
                  {course}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
