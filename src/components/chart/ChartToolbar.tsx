import { TIMEFRAMES, type Timeframe } from '../../data/markets'
import './ChartToolbar.css'

type ChartToolbarProps = {
  timeframe: Timeframe
  chartType: 'candles' | 'line'
  onTimeframe: (tf: Timeframe) => void
  onChartType: (type: 'candles' | 'line') => void
}

export function ChartToolbar({
  timeframe,
  chartType,
  onTimeframe,
  onChartType,
}: ChartToolbarProps) {
  return (
    <div className="chart-toolbar">
      <div className="chart-toolbar__group" role="group" aria-label="Timeframe">
        {TIMEFRAMES.map((tf) => (
          <button
            key={tf}
            type="button"
            className={tf === timeframe ? 'is-active' : undefined}
            onClick={() => onTimeframe(tf)}
          >
            {tf}
          </button>
        ))}
      </div>
      <div className="chart-toolbar__group" role="group" aria-label="Chart type">
        <button
          type="button"
          className={chartType === 'candles' ? 'is-active' : undefined}
          onClick={() => onChartType('candles')}
        >
          Candles
        </button>
        <button
          type="button"
          className={chartType === 'line' ? 'is-active' : undefined}
          onClick={() => onChartType('line')}
        >
          Line
        </button>
      </div>
    </div>
  )
}
