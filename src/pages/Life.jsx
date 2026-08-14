import { useState } from 'react'
import lifeData from '../data/life.json'
import profile from '../data/profile.json'
import MomentModal from '../components/MomentModal.jsx'
import Reveal from '../components/Reveal.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import './Life.css'

const categoryIcons = {
  Trip: '🏔️',
  Trek: '🥾',
  Hackathon: '💻',
  Competition: '🏆',
  Work: '🏢',
  Fest: '🎉',
}

// One tile in the bento grid: cover photo (or gradient fallback) + overlay text.
function MomentTile({ moment, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false)
  const coverFile = moment.cover || moment.photos[0]
  const coverUrl = coverFile
    ? `/photos/life/${moment.slug}/${coverFile}`
    : null
  const showImg = coverUrl && !imgFailed

  return (
    <button
      type="button"
      className={`moment-tile ${moment.size ? `tile-${moment.size}` : ''}`}
      onClick={onOpen}
    >
      {showImg ? (
        <img
          src={coverUrl}
          alt=""
          loading="lazy"
          style={
            moment.coverPosition
              ? { objectPosition: moment.coverPosition }
              : undefined
          }
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="tile-fallback" aria-hidden="true">
          <span>{categoryIcons[moment.category] || '✨'}</span>
        </div>
      )}
      <span className="chip tile-category">{moment.category}</span>
      <div className="tile-overlay">
        <h2>{moment.title}</h2>
        <p>
          {moment.place} · {moment.date}
        </p>
      </div>
    </button>
  )
}

export default function Life() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null) // the moment open in the modal

  usePageMeta({
    title: 'Life — Udbhav Sai Kukkadapu',
    description:
      'Trips, treks, hackathons and competitions — photos and stories from Udbhav Sai Kukkadapu beyond the code.',
  })

  // build the filter list from whatever categories exist in the data
  const categories = ['All', ...new Set(lifeData.moments.map((m) => m.category))]
  const visible =
    filter === 'All'
      ? lifeData.moments
      : lifeData.moments.filter((m) => m.category === filter)

  return (
    <main className="life-page">
      <div className="container section">
        <p className="life-eyebrow">Beyond the code</p>
        <h1 className="life-title gradient-text">Life</h1>
        <p className="life-intro">
          Trips, treks, hackathons, competitions — the moments that don't fit
          on a résumé but make the person behind it.
        </p>

        <a
          className="btn btn-ghost life-insta"
          href={profile.links.instagram}
          target="_blank"
          rel="noreferrer"
        >
          📸 More on Instagram →
        </a>

        <div className="life-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <Reveal>
          <div className="life-grid">
            {visible.map((moment) => (
              <MomentTile
                key={moment.slug}
                moment={moment}
                onOpen={() => setActive(moment)}
              />
            ))}
          </div>
        </Reveal>
      </div>

      {active && (
        <MomentModal moment={active} onClose={() => setActive(null)} />
      )}
    </main>
  )
}
