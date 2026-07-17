export type MarketSymbol = {
  ticker: string
  name: string
  exchange: string
  category: 'Stocks' | 'Crypto' | 'Forex' | 'Indices'
  price: number
  changePct: number
  volume: string
  seed: number
}

export const MARKET_SYMBOLS: MarketSymbol[] = [
  {
    ticker: 'AAPL',
    name: 'Apple Inc.',
    exchange: 'NASDAQ',
    category: 'Stocks',
    price: 214.32,
    changePct: 1.24,
    volume: '48.2M',
    seed: 11,
  },
  {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    exchange: 'NASDAQ',
    category: 'Stocks',
    price: 131.88,
    changePct: 2.71,
    volume: '212M',
    seed: 22,
  },
  {
    ticker: 'TSLA',
    name: 'Tesla, Inc.',
    exchange: 'NASDAQ',
    category: 'Stocks',
    price: 248.5,
    changePct: -0.86,
    volume: '91.4M',
    seed: 33,
  },
  {
    ticker: 'MSFT',
    name: 'Microsoft Corporation',
    exchange: 'NASDAQ',
    category: 'Stocks',
    price: 452.17,
    changePct: 0.54,
    volume: '22.1M',
    seed: 44,
  },
  {
    ticker: 'AMZN',
    name: 'Amazon.com, Inc.',
    exchange: 'NASDAQ',
    category: 'Stocks',
    price: 198.64,
    changePct: 1.08,
    volume: '38.6M',
    seed: 55,
  },
  {
    ticker: 'BTCUSD',
    name: 'Bitcoin / US Dollar',
    exchange: 'CRYPTO',
    category: 'Crypto',
    price: 68420,
    changePct: 3.42,
    volume: '28.4B',
    seed: 66,
  },
  {
    ticker: 'ETHUSD',
    name: 'Ethereum / US Dollar',
    exchange: 'CRYPTO',
    category: 'Crypto',
    price: 3488,
    changePct: 2.15,
    volume: '12.1B',
    seed: 77,
  },
  {
    ticker: 'EURUSD',
    name: 'Euro / US Dollar',
    exchange: 'FX',
    category: 'Forex',
    price: 1.0842,
    changePct: -0.12,
    volume: '92.0B',
    seed: 88,
  },
  {
    ticker: 'SPX',
    name: 'S&P 500',
    exchange: 'CBOE',
    category: 'Indices',
    price: 5621.4,
    changePct: 0.63,
    volume: '2.1B',
    seed: 99,
  },
  {
    ticker: 'NDX',
    name: 'Nasdaq 100',
    exchange: 'NASDAQ',
    category: 'Indices',
    price: 20114.8,
    changePct: 1.12,
    volume: '1.4B',
    seed: 111,
  },
]

export const TIMEFRAMES = ['1m', '5m', '15m', '1H', '4H', '1D', '1W'] as const
export type Timeframe = (typeof TIMEFRAMES)[number]

export function getSymbol(ticker: string): MarketSymbol {
  return MARKET_SYMBOLS.find((s) => s.ticker === ticker) ?? MARKET_SYMBOLS[0]
}
