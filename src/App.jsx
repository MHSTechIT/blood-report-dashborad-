import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import ReportDetail from './pages/ReportDetail'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/report/:bookingId" element={<ReportDetail />} />
      </Route>
    </Routes>
  )
}
