import { Link } from 'react-router-dom'

function AvisoCuenta({ estado }) {
    if (estado === 'sin-sesion') {
        return (
            <div id="aviso-cuenta" className="aviso aviso-cuenta">
                <p className="aviso-titulo">Aún no puedes postularte</p>
                <p>No has iniciado sesión en AMAC.</p>

                <div className="aviso-cuenta-botones">
                    <Link to="/login" className="btn btn-primario">
                        Iniciar sesión
                    </Link>
                    <Link to="/registro" className="btn btn-terciario">
                        Registrar
                    </Link>
                </div>
            </div>
        )
    }

    if (estado === 'no-aprobado') {
        return ( 
            <div id="aviso-cuenta" className="aviso aviso-cuenta">
                <p className="aviso-titulo">Aún no puedes postularte</p>
                <p>
                    Tu registro aún no fue aprobado por AMAC. Debes esperar la aprobación para postularte.
                </p>
            </div>
        )
    }

    return null
}

export default AvisoCuenta