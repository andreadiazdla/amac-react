import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import MisSolicitudes from './pages/MisSolicitudes'

function App() {
  return (
    <>
      <Header />

      <main id="principal" className="principal">
        <Routes>
          <Route path="/mis-solicitudes" element={<MisSolicitudes />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App