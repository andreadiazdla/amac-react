import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

function TarjetaVacante({ vacante }) {
    const sueldo = Number(vacante.sueldo).toLocaleString('es-MX')

    return (
        <article className="vacante">
            <div>
                <header>
                    <h2>{vacante.titulo}</h2>
                    <p className="empresa">{vacante.empresa?.nombre}</p>
                </header>

                <div className="condiciones">
                    <p className="ubicacion">
                        <MapPin className="icono" aria-hidden="true" />
                        <span>{vacante.ubicacion}</span>
                    </p>

                    <p className="jornada">
                        <span className="etiqueta">{vacante.horario}</span>
                        <span>{vacante.categoria}</span>
                    </p>

                    <p>
                        <b>${sueldo} MXN al mes</b>
                    </p>
                </div>
            </div>

            {vacante.telefono_contacto && (
                <aside className="aviso-telefono" aria-label="Medios de postulación">
                    <p>{vacante.medio_postulacion === 'telefono'
                        ? 'La empresa acepta postulaciones por teléfono.'
                        : 'La empresa acepta postulaciones por la plataforma o por teléfono.'}</p>
                    <b>{vacante.telefono_contacto}</b>
                </aside>
            )}

            <div className="acciones-vacante">
                <Link
                    to={`/vacantes/${vacante.id}`}
                    className="btn btn-terciario"
                    aria-label={`Ver más sobre ${vacante.titulo}`}
                    >
                    Ver más
                </Link>

                {vacante.medio_postulacion !== 'telefono' && <button
                type="button"
                className="btn btn-primario"
                aria-label={`Postularme a ${vacante.titulo}`}
                >
                    Postularme
                </button>}
            </div>
        </article>
    )
}

export default TarjetaVacante
