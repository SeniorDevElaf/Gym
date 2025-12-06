import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/layout/Layout'
import Hem from './pages/Hem'
import Autogiro from './pages/Autogiro'
import Gymkort from './pages/Gymkort'
import Ordningsregler from './pages/Ordningsregler'
import OmOss from './pages/OmOss'
import KontaktaOss from './pages/KontaktaOss'

// Component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Hem />} />
          <Route path="/autogiro" element={<Autogiro />} />
          <Route path="/gymkort" element={<Gymkort />} />
          <Route path="/ordningsregler" element={<Ordningsregler />} />
          <Route path="/om-oss" element={<OmOss />} />
          <Route path="/kontakta-oss" element={<KontaktaOss />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
