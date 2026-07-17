import { useMemo, useState } from 'react'
import { MARKET_SYMBOLS, type MarketSymbol } from '../../data/markets'
import './SymbolSearch.css'

type SymbolSearchProps = {
  onSelect: (symbol: MarketSymbol) => void
}

export function SymbolSearch({ onSelect }: SymbolSearchProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return MARKET_SYMBOLS.slice(0, 6)
    return MARKET_SYMBOLS.filter(
      (s) =>
        s.ticker.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q),
    ).slice(0, 8)
  }, [query])

  return (
    <div className="symbol-search">
      <label className="symbol-search__field">
        <span className="visually-hidden">Search symbol</span>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 140)
          }}
          placeholder="Search AAPL, BTC, EURUSD…"
          autoComplete="off"
        />
      </label>
      {open && (
        <ul className="symbol-search__menu" role="listbox">
          {results.map((s) => (
            <li key={s.ticker}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onSelect(s)
                  setQuery('')
                  setOpen(false)
                }}
              >
                <span>
                  <strong>{s.ticker}</strong>
                  <em>{s.name}</em>
                </span>
                <span className="symbol-search__cat">{s.category}</span>
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="symbol-search__empty">No symbols found</li>}
        </ul>
      )}
    </div>
  )
}
