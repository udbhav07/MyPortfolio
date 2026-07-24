import { useEffect, useState } from 'react'
import './Lightbox.css'

export default function Lightbox({ photos, startIndex, onClose }) {
  const [index, setIndex] = useState(startIndex)

  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length)
  const next = () => setIndex((i) => (i + 1) % photos.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + photos.length) % photos.length)
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    // stop the page scrolling behind; restore whatever was there before
    // (matters when the lightbox opens on top of a modal that already locked scroll)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [photos.length, onClose])

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lb-close" onClick={onClose} aria-label="Close">
        ×
      </button>

      <button
        className="lb-nav lb-prev"
        aria-label="Previous photo"
        onClick={(e) => {
          e.stopPropagation()
          prev()
        }}
      >
        ‹
      </button>

      <img
        src={photos[index]}
        alt=""
        onClick={(e) => e.stopPropagation()}
      />

      <button
        className="lb-nav lb-next"
        aria-label="Next photo"
        onClick={(e) => {
          e.stopPropagation()
          next()
        }}
      >
        ›
      </button>

      <span className="lb-count">
        {index + 1} / {photos.length}
      </span>
    </div>
  )
}
