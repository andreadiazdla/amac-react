import { Routes, Route, Outlet } from 'react-router-dom'
import RutaProtegida from './components/RutaProtegida'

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
import RutaProtegida from './components/RutaProtegida'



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
        <Route element={<RutaProtegida rol="empresa"><Outlet /></RutaProtegida>}>
          <Route path="/empresa/vacantes" element={<EmpresaVacantes />} />
          <Route path="/empresa-vacantes" element={<EmpresaVacantes />} />
          <Route path="/solicitudes-recibidas" element={<SolicitudesRecibidas />} />
          <Route path="/solicitudes-vacantes/:id" element={<SolicitudesVacantes />} />
          <Route path="/publicar-vacante" element={<PublicarVacante key="publicar" />} />
          <Route path="/publicar-vacante/:id" element={<PublicarVacante key="editar" />} />
        </Route>

        <Route path="/mis-solicitudes" element={<RutaProtegida rol="candidato"> <MisSolicitudes /> </RutaProtegida>}/>
      </Route>
    </Routes>

  )
}

export default App
