import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import BotonPostular from './BotonPostular'

function TarjetaVacante({ vacante, estado, yaAplico, onPostular }) {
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

            <div className="acciones-vacante">
                <Link
                    to={`/vacantes/${vacante.id}`}
                    className="btn btn-terciario"
                    aria-label={`Ver más sobre ${vacante.titulo}`}
                    >
                    Ver más
                </Link>

                <BotonPostular
                    estado={estado}
                    yaAplico={yaAplico}
                    titulo={vacante.titulo}
                    onPostular={onPostular}
                />
            </div>
        </article>
    )
}

export default TarjetaVacante