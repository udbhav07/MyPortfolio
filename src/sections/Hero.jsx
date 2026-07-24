import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import profile from '../data/profile.json'
import './Hero.css'

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
      </div>

      <div className="container hero-inner">
        <p className="hero-eyebrow">Hi, my name is</p>
        <h1 className="hero-name gradient-text">{profile.name}</h1>
        <h2 className="hero-role" key={roleIndex}>
          {profile.roles[roleIndex]}
        </h2>
        <p className="hero-about">{profile.about}</p>

        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
          >
            Resume 📄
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
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
            Email me
          </a>
          <Link className="btn btn-ghost" to="/life">
            Life beyond code →
          </Link>
        </div>
      </div>
    </section>
  )
}