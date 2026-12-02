import { MapPin, Phone } from 'lucide-react'
import AvisoCuenta from './AvisoCuenta'
import BotonPostular from './BotonPostular'
import { medioPostulacion } from '../lib/postulacion'

function separarLineas(texto) {
    return texto.split('\n')
    .map((linea) => linea.trim())
    .filter((linea) => linea !== '')
}

function InfoVacante({ vacante, estado, yaAplico, onPostular }) {
    const sueldo = Number(vacante.sueldo).toLocaleString('es-MX')
    const requisitos = separarLineas(vacante.requisitos)
    const prestaciones = separarLineas(vacante.prestaciones)
    const telefono = vacante.telefono_contacto
    const medio = medioPostulacion(vacante)

    return (
        <article className="vacante-ampliada">
            <div className="especificaciones">
                <div className="resumen-detalle">
                    <header className="encabezado-detalle">
                        <h1>{vacante.titulo}</h1>
                        <p>{vacante.empresa?.nombre}</p>
                    </header>

                    <div className="condiciones-detalle">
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
            </div>

            <div className="cuerpo-detalle">
                <section aria-labelledby="descripcion-vacante">
                    <h2 id="descripcion-vacante">Descripción del empleo</h2>
                    <p>{vacante.descripcion}</p>
                </section>

                <section aria-labelledby="requisitos-vacante">
                    <h2 id="requisitos-vacante">Requisitos</h2>
                    <ul className="lista-detalle">
                        {requisitos.map((requisito) => (
                            <li key={requisito}>{requisito}</li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="prestaciones-vacante">
                    <h2 id="prestaciones-vacante">Prestaciones</h2>
                    <ul className="lista-detalle">
                        {prestaciones.map((prestacion) => (
                            <li key={prestacion}>{prestacion}</li>
                        ))}
                    </ul>
                </section>
            </div>

            {telefono && (
                <aside className="aviso-telefono" aria-label="Postulación por teléfono">
                    <p>{medio === 'telefono'
                        ? 'Esta empresa solo recibe postulaciones por teléfono.'
                        : 'Esta empresa también recibe postulaciones por teléfono.'}</p>
                    <p>
                        <b>{telefono}</b>
                    </p>
                    <a
                        href={`tel:${telefono.replace(/\s/g, '')}`}
                        className="btn btn-secundario btn-llamar"
                        aria-label={`Llamar al ${telefono}`}
                    >
                        <Phone className="icono" aria-hidden="true" />
                        <span>Llamar</span>
                    </a>
                </aside>
            )}

            {estado !== 'no-candidato' && !(medio === 'telefono' && telefono) && (
                <div className="acciones-detalle">
                    {yaAplico && (
                        <div className="aviso aviso-info">
                            <p className="aviso-titulo">¡Solicitud enviada!</p>
                            <p>Tu postulación quedó registrada en Mis solicitudes.</p>
                        </div>
                    )}

                    <AvisoCuenta estado={estado} />

                    <BotonPostular
                        estado={estado}
                        yaAplico={yaAplico}
                        titulo={vacante.titulo}
                        onPostular={onPostular}
                        confirmacion={false}
                    />
                </div>
            )}
        </article>
    )
}

export default InfoVacante
