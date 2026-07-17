import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ChartPage } from './pages/ChartPage'
import { LandingPage } from './pages/LandingPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/chart" element={<Navigate to="/chart/AAPL" replace />} />
        <Route path="/chart/:ticker" element={<ChartPage />} />
      </Routes>
    </BrowserRouter>
  )
}
