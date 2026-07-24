import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import profile from '../data/profile.json'
import './Navbar.css'

const sectionLinks = [
  ['Education', '/#education'],
  ['Experience', '/#experience'],
  ['Projects', '/#projects'],
  ['Skills', '/#skills'],
  ['Hobbies', '/#hobbies'],
  ['Contact', '/#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <nav className="navbar-inner container">
        <Link to="/" className="brand" onClick={close}>
          <span className="gradient-text">{profile.firstName}</span>
          <span className="brand-dot">.</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          {sectionLinks.map(([label, to]) => (
            <Link key={to} to={to} onClick={close}>
              {label}
            </Link>
          ))}
          <NavLink to="/trips" className="nav-trips" onClick={close}>
            Trips
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
