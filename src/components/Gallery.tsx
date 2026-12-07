const photos = [
  {
    src: 'https://images.pexels.com/photos/2079452/pexels-photo-2079452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Café chaleureux avec des étagères en bois et une ambiance de lecture',
  },
  {
    src: 'https://images.pexels.com/photos/287975/pexels-photo-287975.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Tasse d’espresso et sucrier sur une table en bois',
  },
  {
    src: 'https://images.pexels.com/photos/4916548/pexels-photo-4916548.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Une cliente savourant un café dans un espace moderne',
  },
  {
    src: 'https://images.pexels.com/photos/26280292/pexels-photo-26280292.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Micro vintage et micro moderne dans un studio d’enregistrement',
  },
  {
    src: 'https://images.pexels.com/photos/484/sound-speaker-radio-microphone.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Micro et radio vintage avec casque posés sur une table en bois',
  },
]

export function Gallery() {
  return (
    <section id="galerie" className="section">
      <div className="container">
        <p className="eyebrow">Galerie</p>
        <h2>Le café et la radio</h2>
        <div className="gallery-grid">
          {photos.map((photo) => (
            <figure key={photo.src} className="gallery-item">
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
