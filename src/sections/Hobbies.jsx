import { Link } from 'react-router-dom'
import hobbies from '../data/hobbies.json'
import SectionHeading from '../components/SectionHeading.jsx'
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
              <h3>{hobby.name}</h3>
              <p>{hobby.detail}</p>
            </article>
          ))}
        </div>

        <div className="card hobby-cta">
          <div>
            <h3>Wander often, wonder always 🌍</h3>
            <p>Photos and stories from the places I've been.</p>
          </div>
          <Link className="btn btn-primary" to="/trips">
            Explore my trips →
          </Link>
        </div>
      </div>
    </section>
  )
}
