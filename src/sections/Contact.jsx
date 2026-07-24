import profile from '../data/profile.json'
import SectionHeading from '../components/SectionHeading.jsx'
import './Contact.css'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading index="08" title="Get In Touch" />
        <div className="contact-box">
          <h3>
            Let's build something <span className="gradient-text">great</span> together.
          </h3>
          <p>
            Whether it's an opportunity, a project idea, or just to say hi — my
            inbox is always open.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              Say hello 👋
            </a>
            <a
              className="btn btn-ghost"
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="btn btn-ghost"
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
          <p className="contact-location">📍 {profile.location}</p>
        </div>
      </div>
    </section>
  )
}
