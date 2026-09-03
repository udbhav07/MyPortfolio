import { Link } from 'react-router-dom'
import hobbies from '../data/hobbies.json'
import SectionHeading from '../components/SectionHeading.jsx'
import Disclosure from '../components/Disclosure.jsx'
import './Hobbies.css'

export default function Hobbies() {
  return (
    <section className="section" id="hobbies">
      <div className="container">
        <SectionHeading index="07" title="Hobbies & Interests" />
        <div className="hobby-grid">
          {hobbies.map((hobby) => (
            <article className="card hobby-card" key={hobby.name}>
              <span className="hobby-icon" aria-hidden="true">
                {hobby.icon}
              </span>
              <Disclosure heading={hobby.name}>
                <p className="hobby-detail">{hobby.detail}</p>
              </Disclosure>
            </article>
          ))}
        </div>

        <div className="card hobby-cta">
          <div>
            <h3>Wander often, wonder always 🌍</h3>
            <p>Trips, treks, hackathons — photos and stories from all of it.</p>
          </div>
          <Link className="btn btn-primary" to="/life">
            Explore my life →
          </Link>
        </div>
      </div>
    </section>
  )
}
