import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import Layout from './components/layout/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Plan from './pages/Plan.jsx'
import Revision from './pages/Revision.jsx'
import Progress from './pages/Progress.jsx'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/"              element={<Dashboard />} />
            <Route path="/plan"          element={<Plan />} />
            <Route path="/plan/day/:dayNum" element={<Plan />} />
            <Route path="/revision"      element={<Revision />} />
            <Route path="/progress"      element={<Progress />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  )
}
