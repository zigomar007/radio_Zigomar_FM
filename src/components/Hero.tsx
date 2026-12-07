import { LISTEN_URL } from '../content'

export function Hero() {
  return (
    <section id="accueil" className="hero">
      <img
        className="hero-image"
        src="https://images.pexels.com/photos/35518412/pexels-photo-35518412.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        alt="Intérieur chaleureux d'un café au décor vintage"
      />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="eyebrow">Café-radio franco-arabe</p>
        <h1>
          La Radio des <span className="accent-text">Aventuriers</span> !
        </h1>
        <p className="hero-lead">
          Un refuge sonore pour voyageurs éternels, nostalgiques des années 80 et esprits libres.
        </p>
        <div className="hero-actions">
          <a className="btn" href={LISTEN_URL} target="_blank" rel="noopener noreferrer">
            Écouter en direct
          </a>
          <a className="btn btn-ghost" href="#programme">
            Voir le programme
          </a>
        </div>
      </div>
    </section>
  )
}
