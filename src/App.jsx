import Header from './components/Header'
import Footer from './components/Footer'
import { Routes, Route } from "react-router-dom";
import EmpresaVacantes from "./pages/EmpresaVacantes";
import SolicitudesRecibidas from "./pages/SolicitudesRecibidas";
import SolicitudesVacantes from "./pages/SolicitudesVacantes";
import PublicarVacante from "./pages/PublicarVacante";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<EmpresaVacantes />} />

        <Route path="/empresa/vacantes" element={<EmpresaVacantes />} />

        <Route path="/empresa-vacantes" element={<EmpresaVacantes />} />

        <Route path="/solicitudes-recibidas" element={<SolicitudesRecibidas />} />

        <Route path="/solicitudes-vacantes/:id" element={<SolicitudesVacantes />} />

        <Route path="/publicar-vacante" element={<PublicarVacante />} />

        <Route path="/publicar-vacante/:id" element={<PublicarVacante />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App