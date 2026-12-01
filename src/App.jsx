import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'


import MisSolicitudes from './pages/MisSolicitudes'
import LayoutAuth from './components/LayoutAuth'
import LayoutPrincipal from './components/LayoutPrincipal'
import ListadoVacantes from './pages/ListadoVacantes'
import DetalleVacante from './pages/DetalleVacante'
import Login from './pages/Login'
import RegistroCandidato from './pages/RegistroCandidato'
import RegistroPendiente from './pages/RegistroPendiente'
import RegistroEmpresa from './pages/RegistroEmpresa'
import RegistroConfirmado from './pages/RegistroConfirmado'
import EmpresaVacantes from "./pages/EmpresaVacantes";
import SolicitudesRecibidas from "./pages/SolicitudesRecibidas";
import SolicitudesVacantes from "./pages/SolicitudesVacantes";
import PublicarVacante from "./pages/PublicarVacante";

function App() {
  return (
    <Routes>
      <Route element={<LayoutAuth />}>
        <Route path="/login" element={<Login />} />


        <Route path="/registro" element={<RegistroCandidato />} />
        <Route path="/registro-empresa" element={<RegistroEmpresa />} />
        <Route path="/registro-pendiente" element={<RegistroPendiente />} />
        <Route path="/registro-confirmado" element={<RegistroConfirmado />} />
      </Route>

      <Route element={<LayoutPrincipal />}>
        <Route path="/" element={<ListadoVacantes />} />
        <Route path="/vacantes/:id" element={<DetalleVacante />} />
        <Route path="/mis-solicitudes" element={<MisSolicitudes />} />
      </Route>
    </Routes>

  )
}

export default App