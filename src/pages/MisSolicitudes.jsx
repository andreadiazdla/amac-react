import { useState } from 'react'
import { Link } from 'react-router-dom'
import TarjetaSolicitud from '../components/TarjetaSolicitud'

function MisSolicitudes() {

    const misSolicitudes = []

    const [solicitudes, setSolicitudes] = useState(misSolicitudes)
    const [solicitudCancelada, setSolicitudCancelada] = useState(false)
  
    function cancelarSolicitud(id) {
      setSolicitudes(solicitudes.filter((solicitud) => solicitud.id !== id))
      setSolicitudCancelada(true)
    }   

    return (
        <section className="contenedor">
            <div className="encabezado-pagina">
                <h1>Mis solicitudes</h1>
                <p>Consulta tus postulaciones y revisa la respuesta de cada empresa.</p>
            </div>

            {solicitudCancelada && (
                <div className="aviso" role="status">
                    Solicitud cancelada.
                </div>
            )}

            {solicitudes.length === 0 ? (

                <div className="aviso aviso-info">
                    <div className="aviso-contenido">
                        <h2 className="aviso-titulo">
                            Aún no tienes solicitudes
                        </h2>

                        <p>
                        Cuando te postules a una vacante, aquí verás la fecha de aplicación, la empresa y el estado de tu solicitud.
                        </p>
                    </div>

                    <div className="botones">
                        <Link to="/vacantes" className="btn btn-primario">
                            Buscar empleos
                        </Link>
                    </div>
                </div>

            ) : (

            <div className="grid solicitudes">
                {solicitudes.map((solicitud) => (
                    <TarjetaSolicitud
                        key={solicitud.id}
                        solicitud={solicitud}
                        onCancelar={cancelarSolicitud}
                    />
                ))}
            </div>
        
            )}

        </section>
    )
}

export default MisSolicitudes
