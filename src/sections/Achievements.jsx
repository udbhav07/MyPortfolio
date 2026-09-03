import achievements from '../data/achievements.json'
import SectionHeading from '../components/SectionHeading.jsx'
import Disclosure from '../components/Disclosure.jsx'
import './Achievements.css'

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionHeading index="05" title="Achievements" />
        <div className="ach-grid">
          {achievements.map((ach) => (
            <article className="card ach-card" key={ach.title}>
              <span className="ach-stat accent-text">{ach.stat}</span>
              <Disclosure heading={ach.title}>
                <p className="ach-detail">{ach.detail}</p>
                {/* the link lives inside the detail rather than wrapping the
                    card: an <a> around the toggle would nest one interactive
                    element in another, which breaks both keyboard and click */}
                {ach.link && (
                  <a
                    className="ach-link"
                    href={ach.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View ↗
                  </a>
                )}
              </Disclosure>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
