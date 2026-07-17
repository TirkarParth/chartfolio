import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

type NavbarProps = {
  variant?: 'marketing' | 'terminal'
}

export function Navbar({ variant = 'marketing' }: NavbarProps) {
  return (
    <header className={`navbar navbar--${variant}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Chartfolio home">
          <span className="navbar__mark" aria-hidden="true" />
          <span className="navbar__name">Chartfolio</span>
        </Link>

        {variant === 'marketing' ? (
          <>
            <nav className="navbar__links" aria-label="Primary">
              <a href="#products">Products</a>
              <a href="#markets">Markets</a>
              <a href="#community">Community</a>
            </nav>
            <div className="navbar__actions">
              <Link to="/chart" className="btn btn--ghost">
                Open chart
              </Link>
              <Link to="/chart/AAPL" className="btn btn--primary">
                Launch terminal
              </Link>
            </div>
          </>
        ) : (
          <div className="navbar__actions">
            <NavLink to="/" className="btn btn--ghost">
              Home
            </NavLink>
            <span className="navbar__live">
              <span className="navbar__pulse" />
              Markets open
            </span>
          </div>
        )}
      </div>
    </header>
  )
}
