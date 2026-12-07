import { LISTEN_URL, navItems } from '../content'

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#accueil" className="brand">
          <span className="brand-dot" aria-hidden="true" />
          Radio Zigomar 98.3 FM
        </a>
        <nav className="site-nav" aria-label="Navigation principale">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-small" href={LISTEN_URL} target="_blank" rel="noopener noreferrer">
          Écouter
        </a>
      </div>
    </header>
  )
}
