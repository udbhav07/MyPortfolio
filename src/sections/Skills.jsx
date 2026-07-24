import skills from '../data/skills.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading index="04" title="Skills" />
        <div className="skills-grid">
          {skills.map((group) => (
            <div className="card skills-card" key={group.group}>
              <h3>{group.group}</h3>
              <div className="chip-row">
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
