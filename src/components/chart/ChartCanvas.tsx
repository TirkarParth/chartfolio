import { useEffect, useRef } from 'react'
import {
  CandlestickSeries,
  ColorType,
  CrosshairMode,
  HistogramSeries,
  LineSeries,
  createChart,
  type IChartApi,
} from 'lightweight-charts'
import { generateCandles } from '../../data/generateCandles'
import type { MarketSymbol, Timeframe } from '../../data/markets'
import './ChartCanvas.css'

type ChartCanvasProps = {
  symbol: MarketSymbol
  timeframe: Timeframe
  chartType: 'candles' | 'line'
}

export function ChartCanvas({ symbol, timeframe, chartType }: ChartCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const showIntraday =
      timeframe === '1m' ||
      timeframe === '5m' ||
      timeframe === '15m' ||
      timeframe === '1H'

    const chart = createChart(el, {
      layout: {
        background: { type: ColorType.Solid, color: '#0a1420' },
        textColor: '#8fa3b8',
        fontFamily: 'IBM Plex Sans, sans-serif',
      },
      grid: {
        vertLines: { color: 'rgba(148, 178, 210, 0.08)' },
        horzLines: { color: 'rgba(148, 178, 210, 0.08)' },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: { color: 'rgba(30, 214, 165, 0.45)', width: 1, style: 2 },
        horzLine: { color: 'rgba(30, 214, 165, 0.45)', width: 1, style: 2 },
      },
      rightPriceScale: {
        borderColor: 'rgba(148, 178, 210, 0.14)',
      },
      timeScale: {
        borderColor: 'rgba(148, 178, 210, 0.14)',
        timeVisible: showIntraday,
      },
      width: el.clientWidth,
      height: el.clientHeight,
    })

    chartRef.current = chart
    const { candles, volumes } = generateCandles(symbol.price, symbol.seed, timeframe)

    if (chartType === 'candles') {
      const series = chart.addSeries(CandlestickSeries, {
        upColor: '#1ed6a5',
        downColor: '#ff5d6c',
        borderUpColor: '#1ed6a5',
        borderDownColor: '#ff5d6c',
        wickUpColor: '#1ed6a5',
        wickDownColor: '#ff5d6c',
      })
      series.setData(candles)
    } else {
      const series = chart.addSeries(LineSeries, {
        color: '#1ed6a5',
        lineWidth: 2,
      })
      series.setData(candles.map((c) => ({ time: c.time, value: c.close })))
    }

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: 'volume' },
      priceScaleId: 'volume',
    })
    chart.priceScale('volume').applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    })
    volumeSeries.setData(volumes)
    chart.timeScale().fitContent()

    const observer = new ResizeObserver(() => {
      if (!containerRef.current || !chartRef.current) return
      chartRef.current.applyOptions({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      })
    })
    observer.observe(el)

    return () => {
      observer.disconnect()
      chart.remove()
      chartRef.current = null
    }
  }, [symbol, timeframe, chartType])

  return <div className="chart-canvas" ref={containerRef} />
}
