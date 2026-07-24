import { useEffect, useState } from 'react'
import PhotoTile from './PhotoTile.jsx'
import Lightbox from './Lightbox.jsx'
import './MomentModal.css'

// Fullscreen detail view for one life moment: story + photo gallery.
export default function MomentModal({ moment, onClose }) {
  const [lightbox, setLightbox] = useState(null)
  const photoUrls = moment.photos.map(
    (file) => `/photos/life/${moment.slug}/${file}`
  )

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    // while the lightbox is open, Esc should close only the lightbox
    if (!lightbox) window.addEventListener('keydown', onKey)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, lightbox])

  return (
    <div className="moment-modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <span className="chip">{moment.category}</span>
        <h2 className="modal-title">{moment.title}</h2>
        <p className="modal-meta">
          📍 {moment.place} · 🗓 {moment.date}
        </p>
        <p className="modal-story">{moment.story}</p>

        <div className="modal-grid">
          {moment.photos.map((file, i) => (
            <PhotoTile
              key={file}
              src={photoUrls[i]}
              alt={`${moment.title} — photo ${i + 1}`}
              onClick={() => setLightbox({ index: i })}
            />
          ))}
        </div>
      </div>

      {lightbox && (
        <Lightbox
          photos={photoUrls}
          startIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  )
}
