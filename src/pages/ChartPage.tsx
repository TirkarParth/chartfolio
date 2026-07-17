import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChartCanvas } from '../components/chart/ChartCanvas'
import { ChartToolbar } from '../components/chart/ChartToolbar'
import { DetailsPanel } from '../components/chart/DetailsPanel'
import { SymbolSearch } from '../components/chart/SymbolSearch'
import { Watchlist } from '../components/chart/Watchlist'
import { Navbar } from '../components/layout/Navbar'
import {
  getSymbol,
  type MarketSymbol,
  type Timeframe,
} from '../data/markets'
import './ChartPage.css'

export function ChartPage() {
  const { ticker = 'AAPL' } = useParams()
  const navigate = useNavigate()
  const [symbol, setSymbol] = useState<MarketSymbol>(() => getSymbol(ticker))
  const [timeframe, setTimeframe] = useState<Timeframe>('1D')
  const [chartType, setChartType] = useState<'candles' | 'line'>('candles')

  useEffect(() => {
    setSymbol(getSymbol(ticker))
  }, [ticker])

  const selectSymbol = (next: MarketSymbol) => {
    setSymbol(next)
    navigate(`/chart/${next.ticker}`, { replace: true })
  }

  const up = symbol.changePct >= 0

  return (
    <div className="chart-page">
      <Navbar variant="terminal" />
      <div className="chart-page__shell">
        <Watchlist activeTicker={symbol.ticker} onSelect={selectSymbol} />

        <main className="chart-page__main">
          <div className="chart-page__header">
            <div className="chart-page__title">
              <h1>{symbol.ticker}</h1>
              <span className="chart-page__exchange">{symbol.exchange}</span>
              <span className={`mono chart-page__price ${up ? 'up' : 'down'}`}>
                {formatPrice(symbol.price)}
              </span>
              <span className={`mono ${up ? 'up' : 'down'}`}>
                {up ? '+' : ''}
                {symbol.changePct.toFixed(2)}%
              </span>
            </div>
            <SymbolSearch onSelect={selectSymbol} />
          </div>

          <ChartToolbar
            timeframe={timeframe}
            chartType={chartType}
            onTimeframe={setTimeframe}
            onChartType={setChartType}
          />

          <div className="chart-page__canvas">
            <ChartCanvas
              symbol={symbol}
              timeframe={timeframe}
              chartType={chartType}
            />
          </div>
        </main>

        <DetailsPanel symbol={symbol} />
      </div>
    </div>
  )
}

function formatPrice(n: number) {
  if (n >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 2 })
  if (n >= 10) return n.toFixed(2)
  return n.toFixed(4)
}
