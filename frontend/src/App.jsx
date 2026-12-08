import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import LeadScoring from './pages/LeadScoring'
import ChurnAlerts from './pages/ChurnAlerts'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="/lead-scoring" element={<LeadScoring />} />
            <Route path="/churn-alerts" element={<ChurnAlerts />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
