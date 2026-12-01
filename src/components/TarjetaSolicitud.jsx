
import { useState } from 'react'

function TarjetaSolicitud({ solicitud, onCancelar }) {

  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false)

  return (
    <article className="tarjeta">
      <div className="tarjeta-contenido">
        <h2 className="tarjeta-titulo">{solicitud.titulo}</h2>
        <p>{solicitud.empresa}</p>
        <p><strong>Fecha de aplicación: </strong>{solicitud.fecha}</p>
      </div>

      <div className="tarjeta-acciones">
        <span className={`estado estado-${solicitud.claseEstado}`}>
          {solicitud.estatus}
        </span>

        {solicitud.claseEstado === 'pendiente' && !mostrarConfirmacion && (
          <button
            type="button"
            className="btn btn-terciario"
            onClick={() => setMostrarConfirmacion(true)}
          >
            Cancelar solicitud
          </button>
        )}
      </div>

      {mostrarConfirmacion && (
        <div className="tarjeta-seccion aviso">

          <div className="aviso-contenido">
            <h2 className="aviso-titulo">
              ¿Cancelar esta solicitud?
            </h2>

            <p>
              Si confirmas, retirarás tu postulación a este empleo.
            </p>
          </div>

          <div className="botones">
            <button
              type="button"
              className="btn btn-terciario"
              onClick={() => setMostrarConfirmacion(false)}
            >
              Conservar solicitud
            </button>

            <button
              type="button"
              className="btn btn-primario"
              onClick={() => onCancelar(solicitud.id)}
            >
              Cancelar solicitud
            </button>
          </div>

        </div>
      )}

    </article>
  )
}

export default TarjetaSolicitud
