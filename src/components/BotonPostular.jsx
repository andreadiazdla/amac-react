import { useState } from 'react'
import { Link } from 'react-router-dom'

function BotonPostular({ estado, yaAplico, titulo, onPostular, confirmacion = true }) {
    const [enviando, setEnviando] = useState(false)
    const [mensaje, setMensaje] = useState('')

    if (estado === 'no-candidato') return null

    const bloqueado = estado !== 'candidato' || enviando
    const explicadoPorAviso = estado === 'sin-sesion' || estado === 'no-aprobado'

    async function manejarClick() {
        if (bloqueado) {
            if (estado === 'no-aprobado') {
                setMensaje('Tu registro aún no fue aprobado por AMAC. Debes esperar la aprobación para postularte.')
            } else if (estado === 'sin-sesion') {
                setMensaje('Inicia sesión para postularte.')
            }
            return
        }
        
        setEnviando(true)
        setMensaje('')

        const resultado = await onPostular()

        setEnviando(false)
        if (resultado.ok) {
            setMensaje(confirmacion ? '¡Listo! Tu solicitud fue enviada.' : '')    
        } else {
            setMensaje(resultado.mensaje)
        }
        
    }

    return (
        <>
            {yaAplico ? (
                <Link to="/mis-solicitudes" className="btn btn-terciario">
                    Mis solicitudes
                </Link>
            ) : (
                <button
                    type="button"
                    className={`btn ${bloqueado ? 'btn-deshabilitado' : 'btn-primario'}`}
                    aria-disabled={bloqueado}
                    aria-describedby={explicadoPorAviso ? 'aviso-cuenta' : undefined}
                    aria-label={`Postularme a ${titulo}`}
                    onClick={manejarClick}
                >
                    Postularme
                </button>
            )}

            {mensaje && (
                <p className="mensaje-postulacion" role="status">
                    {mensaje}
                </p>
            )}
        </>
    )
}

export default BotonPostular