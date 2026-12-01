import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AvisoPostulacion() {
  const { sesion, perfil, cargando } = useAuth()

  if (cargando) return null

  if (!sesion) {
    return (
      <div className="aviso" role="status">
        <div className="aviso-contenido">
          <p className="aviso-titulo">Aún no puedes postularte</p>
          <p>No has iniciado sesión en AMAC.</p>
        </div>
        <div className="botones">
          <Link className="btn btn-primario" to="/login">Iniciar sesión</Link>
          <Link className="btn btn-terciario" to="/registro">Registrar</Link>
        </div>
      </div>
    )
  }

  if (perfil?.rol === 'candidato' && !perfil.aprobado) {
    return (
      <div className="aviso aviso-info" role="status">
        <p className="aviso-titulo">Tu registro está pendiente de aprobación</p>
        <p>
          AMAC revisará tu cuenta. Mientras tanto puedes ver las vacantes;
          podrás postularte cuando tu registro sea aprobado.
        </p>
      </div>
    )
  }

  return null
}