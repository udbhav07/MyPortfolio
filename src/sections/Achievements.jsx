import achievements from '../data/achievements.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Achievements.css'

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionHeading index="05" title="Achievements" />
        <div className="ach-grid">
          {achievements.map((ach) => {
            const card = (
              <article className="card ach-card" key={ach.title}>
                <span className="ach-stat gradient-text">{ach.stat}</span>
                <h3>{ach.title}</h3>
                <p>{ach.detail}</p>
              </article>
            )
            return ach.link ? (
              <a href={ach.link} target="_blank" rel="noreferrer" key={ach.title}>
                {card}
              </a>
            ) : (
              card
            )
          })}
        </div>
      </div>
    </section>
  )
}
