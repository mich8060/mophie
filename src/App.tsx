import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteHeader } from './components/SiteHeader'
import { CompetitiveAnalysisPage } from './pages/CompetitiveAnalysisPage'
import { BrandGuidelinesPage } from './pages/BrandGuidelinesPage'
import { MarketPage } from './pages/MarketPage'
import { TimelinePage } from './pages/TimelinePage'
import { WebsiteEvaluationPage } from './pages/WebsiteEvaluationPage'

function App() {
  return (
    <BrowserRouter>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<TimelinePage />} />
        <Route path="/market" element={<MarketPage />} />
        <Route path="/brand-guidelines" element={<BrandGuidelinesPage />} />
        <Route path="/website-evaluation" element={<WebsiteEvaluationPage />} />
        <Route path="/competitive-analysis" element={<CompetitiveAnalysisPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
