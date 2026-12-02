import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import TarjetaSolicitud from '../components/TarjetaSolicitud'

function MisSolicitudes() {

    const { sesion } = useAuth()

    const [solicitudes, setSolicitudes] = useState([])
    const [cargando, setCargando] = useState(true)
    const [hayError, setHayError] = useState(false)
    const [solicitudCancelada, setSolicitudCancelada] = useState(false)

    useEffect(() => {

        async function cargarSolicitudes(){
            try {
                setCargando(true)
                setHayError(false)

                const { data, error } = await supabase
                    .from('solicitudes')
                    .select(`
                        id,
                        estatus,
                        creada_en,
                        vacante:vacantes(
                            titulo,
                            empresa:perfiles(nombre)
                        )
                    `)
                    .eq('candidato_id', sesion.user.id)
                    .neq('estatus','Cancelada')

                if (error) throw error

                setSolicitudes(data)

            } catch (error) {
                console.error(error)
                setHayError(true)

            } finally {
                setCargando(false)
            }
        }

        if (sesion === undefined) return

        if (sesion) {
            cargarSolicitudes()
        } else {
            setCargando(false)
        }

    }, [sesion])
  
    async function cancelarSolicitud(id) {
        try {
            const { data, error } = await supabase
                .from('solicitudes')
                .update({ estatus: 'Cancelada' })
                .eq('id', id)
                .eq('candidato_id', sesion.user.id)
                .in('estatus', ['Enviada', 'En revisión'])
                .select('id')
    
            if (error) throw error
    
            if (data.length === 0) {
                throw new Error('No se pudo cancelar la solicitud')
            }
    
            setSolicitudes(
                solicitudes.filter((solicitud) => solicitud.id !== id)
            )
    
            setSolicitudCancelada(true)
            return true
    
        } catch (error) {
            console.error(error)
            setHayError(true)
            return false
        }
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

            {hayError && (
                <div className="aviso" role="status">
                    No pudimos cargar tus solicitudes.
                </div>
            )}

            {cargando ? (
                <p>Cargando solicitudes...</p>
            ) : !sesion ? (
                <div className="aviso aviso-info aviso-contenido">
                    <p>Inicia sesión para ver tus solicitudes.</p>
                    <div className="botones">
                        <Link to="/Login" className="btn btn-primario">
                            Iniciar sesión
                        </Link>
                    </div>
                </div>
            ) : hayError ? null
            
            : solicitudes.length === 0 ? (

                <div className="aviso aviso-info ">
                    <div className="aviso-contenido">
                        <h2 className="aviso-titulo">
                            Aún no tienes solicitudes
                        </h2>

                        <p>
                            Cuando te postules a una vacante, aquí verás la fecha de aplicación, la empresa y el estado de tu solicitud.
                        </p>
                    </div>

                    <div className="botones">
                        <Link to="/" className="btn btn-primario">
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
