import type { MarketSymbol } from '../../data/markets'
import './DetailsPanel.css'

type DetailsPanelProps = {
  symbol: MarketSymbol
}

export function DetailsPanel({ symbol }: DetailsPanelProps) {
  const up = symbol.changePct >= 0
  const open = symbol.price * (1 - symbol.changePct / 200)
  const high = symbol.price * 1.012
  const low = symbol.price * 0.988

  return (
    <aside className="details-panel">
      <div className="details-panel__head">
        <h2>Details</h2>
      </div>
      <div className="details-panel__body">
        <p className="details-panel__name">{symbol.name}</p>
        <p className="details-panel__meta">
          {symbol.exchange} · {symbol.category}
        </p>
        <p className={`details-panel__price mono ${up ? 'up' : 'down'}`}>
          {formatPrice(symbol.price)}
        </p>
        <p className={`details-panel__chg mono ${up ? 'up' : 'down'}`}>
          {up ? '+' : ''}
          {symbol.changePct.toFixed(2)}% today
        </p>

        <dl className="details-panel__stats">
          <div>
            <dt>Open</dt>
            <dd className="mono">{formatPrice(open)}</dd>
          </div>
          <div>
            <dt>High</dt>
            <dd className="mono">{formatPrice(high)}</dd>
          </div>
          <div>
            <dt>Low</dt>
            <dd className="mono">{formatPrice(low)}</dd>
          </div>
          <div>
            <dt>Volume</dt>
            <dd className="mono">{symbol.volume}</dd>
          </div>
        </dl>

        <div className="details-panel__note">
          Demo quotes simulated for Chartfolio. Connect a market data feed for live prices.
        </div>
      </div>
    </aside>
  )
}

function formatPrice(n: number) {
  if (n >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 2 })
  if (n >= 10) return n.toFixed(2)
  return n.toFixed(4)
}
