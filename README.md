# Chartfolio

A TradingView-inspired charting platform demo built with React, Vite, and [Lightweight Charts](https://tradingview.github.io/lightweight-charts/).

## Features

- Marketing landing page with market ticker rail
- Full chart terminal with candlestick / line views
- Multi-timeframe controls (1m → 1W)
- Symbol search across stocks, crypto, forex, and indices
- Watchlist and details panels

## Getting started

Requires Node 22+.

```bash
nvm use
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Typecheck and production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run oxlint |

## Note

Market prices and candles are simulated for demonstration. Connect a real market-data provider for live quotes.
