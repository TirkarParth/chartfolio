import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { MARKET_SYMBOLS } from '../data/markets'
import './LandingPage.css'

export function LandingPage() {
  const movers = MARKET_SYMBOLS.slice(0, 8)

  return (
    <div className="landing">
      <Navbar />

      <section className="hero">
        <div className="hero__atmosphere" aria-hidden="true" />
        <div className="hero__content">
          <p className="hero__brand">Chartfolio</p>
          <h1>See every market move before the crowd reacts.</h1>
          <p className="hero__sub">
            Professional charts, lightning watchlists, and a terminal built for clarity —
            across stocks, crypto, forex, and indices.
          </p>
          <div className="hero__cta">
            <Link to="/chart/NVDA" className="btn btn--primary btn--lg">
              Start charting free
            </Link>
            <a href="#markets" className="btn btn--ghost btn--lg">
              Explore markets
            </a>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__screen">
            <div className="hero__screen-top">
              <span>NVDA · 1D</span>
              <span className="up mono">+2.71%</span>
            </div>
            <svg className="hero__chart" viewBox="0 0 640 280" preserveAspectRatio="none">
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1ed6a5" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#1ed6a5" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 210 C40 200 70 230 110 180 C150 120 180 150 220 130 C270 100 300 160 340 120 C390 70 430 90 480 60 C530 30 580 80 640 40 L640 280 L0 280 Z"
                fill="url(#areaFill)"
              />
              <path
                d="M0 210 C40 200 70 230 110 180 C150 120 180 150 220 130 C270 100 300 160 340 120 C390 70 430 90 480 60 C530 30 580 80 640 40"
                fill="none"
                stroke="#1ed6a5"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </section>

      <section className="ticker-rail" id="markets" aria-label="Live market movers">
        <div className="ticker-rail__track">
          {[...movers, ...movers].map((s, i) => (
            <Link
              key={`${s.ticker}-${i}`}
              to={`/chart/${s.ticker}`}
              className="ticker-chip"
            >
              <strong>{s.ticker}</strong>
              <span className="mono">{s.price.toLocaleString()}</span>
              <span className={`mono ${s.changePct >= 0 ? 'up' : 'down'}`}>
                {s.changePct >= 0 ? '+' : ''}
                {s.changePct.toFixed(2)}%
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="features" id="products">
        <div className="section-head">
          <h2>Everything you need to trade with conviction</h2>
          <p>One workspace for discovery, analysis, and execution readiness.</p>
        </div>
        <div className="feature-grid">
          <article className="feature">
            <h3>Precision charts</h3>
            <p>
              Candlesticks, volume, and multi-timeframe views tuned for speed —
              the same visual language pros rely on.
            </p>
          </article>
          <article className="feature">
            <h3>Watchlists that move</h3>
            <p>
              Track equities, crypto pairs, FX, and indices in one pane. Jump to
              any symbol without losing context.
            </p>
          </article>
          <article className="feature">
            <h3>Market context</h3>
            <p>
              Spot relative strength and volume shifts instantly with a terminal
              layout designed for focus, not clutter.
            </p>
          </article>
        </div>
      </section>

      <section className="community" id="community">
        <div className="community__panel">
          <h2>Built for traders who live in the chart</h2>
          <p>
            Chartfolio brings institutional charting patterns to a modern browser
            experience — no install, no noise.
          </p>
          <Link to="/chart/BTCUSD" className="btn btn--primary btn--lg">
            Open BTC chart
          </Link>
        </div>
      </section>

      <footer className="footer">
        <span className="footer__brand">Chartfolio</span>
        <span className="footer__note">Demo market data for illustration.</span>
      </footer>
    </div>
  )
}
