export function Schedule() {
  return (
    <section id="programme" className="section section-alt">
      <div className="container">
        <p className="eyebrow">Programme</p>
        <h2>Nos rendez-vous</h2>
        <div className="show-grid">
          <article className="show-card show-card-featured">
            <p className="show-time">Lundi au samedi, 6h à 10h</p>
            <h3>La Matinale avec Dali</h3>
            <p>
              Le programme phare de la station. Un ton chaleureux et complice pour bien commencer la journée,
              avec Dali aux commandes.
            </p>
          </article>
          <article className="show-card">
            <p className="show-time">En soirée</p>
            <h3>Les émissions du soir</h3>
            <p>Des formats plus intimes, en français et en arabe, pour prolonger la journée en douceur.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
