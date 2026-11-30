import { Routes, Route } from 'react-router-dom'

import LayoutAuth from './components/LayoutAuth'
import LayoutPrincipal from './components/LayoutPrincipal'
import ListadoVacantes from './pages/ListadoVacantes'
import Login from './pages/Login'
import RegistroCandidato from './pages/RegistroCandidato'
import RegistroPendiente from './pages/RegistroPendiente'

function App() {
  return (
    <Routes>
      {/* Pantallas con panel azul, sin Footer */}
      <Route element={<LayoutAuth />}>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<RegistroCandidato />} />
        <Route path="/registro-pendiente" element={<RegistroPendiente />} />
      </Route>

      {/* Pantallas normales, con Header y Footer */}
      <Route element={<LayoutPrincipal />}>
        <Route path="/" element={<ListadoVacantes />} />
      </Route>
    </Routes>
  )
}

export default App