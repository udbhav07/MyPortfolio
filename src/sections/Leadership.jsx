import leadership from '../data/leadership.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Leadership.css'

export default function Leadership() {
  return (
    <section className="section" id="leadership">
      <div className="container">
        <SectionHeading index="06" title="Leadership & Extracurriculars" />
        <div className="lead-grid">
          {leadership.map((item) => (
            <article className="card lead-card" key={item.title}>
              <span className="lead-icon" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p className="lead-org">
                  {item.org} · {item.period}
                </p>
                <p className="lead-detail">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
