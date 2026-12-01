import { Link } from 'react-router-dom'

export default function RegistroPendiente() {
  return (
    <main id="principal" className="panel-formulario">
      <div className="contenedor">
        <div className="formulario-encabezado">
          <h1>Recibimos tu registro</h1>
          <p>Gracias por registrarte en AMAC.</p>
        </div>

        <div className="aviso aviso-info">
          <p className="aviso-titulo">Tu cuenta está pendiente</p>
          <p>Aún no está habilitada para postularte. Falta este requisito:</p>
        </div>

        <ol className="lista-pasos">
          <li className="paso">
            <span className="paso-numero" aria-hidden="true">1</span>
            <div className="paso-contenido">
              <span className="estado estado-pendiente">Pendiente</span>
              <h2 className="paso-titulo">Recibir la aprobación de AMAC</h2>
              <p>
                AMAC revisará tu solicitud antes de habilitar tu cuenta. Mientras tanto,
                puedes ver las vacantes disponibles.
              </p>
            </div>
          </li>
        </ol>

        <Link className="btn btn-primario" to="/">Volver al inicio</Link>
      </div>
    </main>
  )
}
