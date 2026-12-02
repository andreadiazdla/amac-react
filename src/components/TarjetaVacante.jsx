import { MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import BotonPostular from './BotonPostular'
import { medioPostulacion } from '../lib/postulacion'


function TarjetaVacante({ vacante, estado, yaAplico, onPostular }) {
    const sueldo = Number(vacante.sueldo).toLocaleString('es-MX')
    const medio = medioPostulacion(vacante)
    const telefono = vacante.telefono_contacto
    const soloTelefono = medio === 'telefono' && telefono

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

                    {medio === 'ambos' && (
                        <p className="medio-telefono">
                            <Phone className="icono" aria-hidden="true" />
                            <span>También por teléfono</span>
                        </p>
                    )}
                </div>
            </div>

            {soloTelefono && (
                <aside className="aviso-telefono" aria-label="Postulación por teléfono">
                    <p>Esta empresa solo recibe postulaciones por teléfono.</p>
                    <p>
                        <b>{telefono}</b>
                    </p>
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

                {soloTelefono ? (
                    <a
                        href={`tel:${telefono.replace(/\s/g, '')}`}
                        className="btn btn-primario btn-llamar"
                        aria-label={`Llamar al ${telefono} para ${vacante.titulo}`}
                    >
                        <Phone className="icono" aria-hidden="true" />
                        <span>Llamar</span>
                    </a>
                ) : (
                    <BotonPostular
                        estado={estado}
                        yaAplico={yaAplico}
                        titulo={vacante.titulo}
                        onPostular={onPostular}
                    />
                )}
            </div>
        </article>
    )
}

export default TarjetaVacante
