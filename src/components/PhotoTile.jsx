import { useState } from 'react'
import './PhotoTile.css'

// Shows the photo if it exists; falls back to a styled placeholder tile
// when the image file hasn't been added to public/photos yet.
export default function PhotoTile({ src, alt, onClick }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="photo-tile photo-placeholder">
        <span aria-hidden="true">📷</span>
        <small>{src.split('/').pop()}</small>
      </div>
    )
  }

  return (
    <button type="button" className="photo-tile" onClick={onClick}>
      <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
    </button>
  )
}
