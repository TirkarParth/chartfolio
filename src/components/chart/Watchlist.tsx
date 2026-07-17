import { MARKET_SYMBOLS, type MarketSymbol } from '../../data/markets'
import './Watchlist.css'

type WatchlistProps = {
  activeTicker: string
  onSelect: (symbol: MarketSymbol) => void
}

export function Watchlist({ activeTicker, onSelect }: WatchlistProps) {
  return (
    <aside className="watchlist">
      <div className="watchlist__head">
        <h2>Watchlist</h2>
        <span>{MARKET_SYMBOLS.length}</span>
      </div>
      <ul className="watchlist__list">
        {MARKET_SYMBOLS.map((s) => {
          const up = s.changePct >= 0
          return (
            <li key={s.ticker}>
              <button
                type="button"
                className={s.ticker === activeTicker ? 'is-active' : undefined}
                onClick={() => onSelect(s)}
              >
                <span className="watchlist__sym">
                  <strong>{s.ticker}</strong>
                  <em>{s.exchange}</em>
                </span>
                <span className="watchlist__px">
                  <span className="mono">{formatPrice(s.price)}</span>
                  <span className={`mono ${up ? 'up' : 'down'}`}>
                    {up ? '+' : ''}
                    {s.changePct.toFixed(2)}%
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

function formatPrice(n: number) {
  if (n >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 2 })
  if (n >= 10) return n.toFixed(2)
  return n.toFixed(4)
}
