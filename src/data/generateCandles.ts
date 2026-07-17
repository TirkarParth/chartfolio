import type { CandlestickData, HistogramData, Time, UTCTimestamp } from 'lightweight-charts'
import type { Timeframe } from './markets'

function mulberry32(seed: number) {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function stepSeconds(tf: Timeframe): number {
  switch (tf) {
    case '1m':
      return 60
    case '5m':
      return 300
    case '15m':
      return 900
    case '1H':
      return 3600
    case '4H':
      return 14400
    case '1D':
      return 86400
    case '1W':
      return 604800
  }
}

export type CandleSeries = {
  candles: CandlestickData<Time>[]
  volumes: HistogramData<Time>[]
}

export function generateCandles(
  basePrice: number,
  seed: number,
  timeframe: Timeframe,
  count = 180,
): CandleSeries {
  const rand = mulberry32(seed + timeframe.length * 17)
  const step = stepSeconds(timeframe)
  const now = Math.floor(Date.now() / 1000)
  const start = now - count * step

  let price = basePrice * (0.82 + rand() * 0.18)
  const volatility = Math.max(basePrice * 0.004, 0.0008)

  const candles: CandlestickData<Time>[] = []
  const volumes: HistogramData<Time>[] = []

  for (let i = 0; i < count; i++) {
    const drift = (rand() - 0.48) * volatility * basePrice
    const open = price
    const close = Math.max(0.0001, open + drift)
    const high = Math.max(open, close) + rand() * volatility * basePrice * 0.6
    const low = Math.min(open, close) - rand() * volatility * basePrice * 0.6
    const time = (start + i * step) as UTCTimestamp
    const up = close >= open

    candles.push({
      time,
      open: Number(open.toFixed(4)),
      high: Number(high.toFixed(4)),
      low: Number(low.toFixed(4)),
      close: Number(close.toFixed(4)),
    })

    volumes.push({
      time,
      value: Math.round(40_000 + rand() * 220_000),
      color: up ? 'rgba(30, 214, 165, 0.35)' : 'rgba(255, 93, 108, 0.35)',
    })

    price = close
  }

  return { candles, volumes }
}
