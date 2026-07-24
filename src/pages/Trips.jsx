import { useState } from 'react'
import tripsData from '../data/trips.json'
import PhotoTile from '../components/PhotoTile.jsx'
import Lightbox from '../components/Lightbox.jsx'
import Reveal from '../components/Reveal.jsx'
import './Trips.css'

export default function Trips() {
  // when open: { photos: [urls], index: number } — null means closed
  const [lightbox, setLightbox] = useState(null)

  return (
    <main className="trips-page">
      <div className="container section">
        <p className="trips-eyebrow">Beyond the code</p>
        <h1 className="trips-title gradient-text">Trips & Adventures</h1>
        <p className="trips-intro">
          Places I've been, food I've eaten, and memories I've collected along
          the way.
        </p>

        <div className="trip-list">
          {tripsData.trips.map((trip) => {
            const photoUrls = trip.photos.map(
              (file) => `/photos/trips/${trip.slug}/${file}`
            )
            return (
              <Reveal key={trip.slug}>
                <article className="card trip-card">
                  <header className="trip-header">
                    <h2>{trip.title}</h2>
                    <p className="trip-meta">
                      📍 {trip.place} · 🗓 {trip.date}
                    </p>
                  </header>
                  <p className="trip-story">{trip.story}</p>
                  <div className="trip-grid">
                    {trip.photos.map((file, i) => (
                      <PhotoTile
                        key={file}
                        src={photoUrls[i]}
                        alt={`${trip.title} — photo ${i + 1}`}
                        onClick={() =>
                          setLightbox({ photos: photoUrls, index: i })
                        }
                      />
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>

      {lightbox && (
        <Lightbox
          photos={lightbox.photos}
          startIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </main>
  )
}
