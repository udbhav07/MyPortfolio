import leadership from '../data/leadership.json'
import SectionHeading from '../components/SectionHeading.jsx'
import Disclosure from '../components/Disclosure.jsx'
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
              <div className="lead-body">
                <Disclosure heading={item.title} align="center">
                  <p className="lead-org">
                    {item.org} · {item.period}
                  </p>
                  <p className="lead-detail">{item.detail}</p>
                </Disclosure>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
