import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import InfoVacante from '../components/InfoVacante'
import { useAuth } from '../context/AuthContext'
import { estadoUsuario, obtenerVacantesAplicadas, postular } from '../lib/postulacion'
import Decoracion from '../components/Decoracion'

function DetalleVacante() {
    const { id } = useParams()
    const idValido = /^\d+$/.test(id)

    const [vacante, setVacante] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [hayError, setHayError] = useState(false)

    const { perfil, cargando: cargandoSesion } = useAuth()
    const estado = estadoUsuario(perfil, cargandoSesion)
    const candidatoId = perfil?.rol === 'candidato' ? perfil.id : null
    const [aplicadas, setAplicadas] = useState([])

    useEffect(() => {
        if (!idValido) return

        let ignorar = false

        async function cargarVacante() {
            setCargando(true)
            setHayError(false)
            window.scrollTo(0, 0)

            const { data, error } = await supabase
                .from('vacantes')
                .select('*, empresa:perfiles(nombre)')
                .eq('id', id)
                .maybeSingle()

            if (ignorar) return

            if (error) { 
                setHayError(true)
            } else {
                setVacante(data)
            }

            setCargando(false)
        }

        cargarVacante()

        return () => {
            ignorar = true
        }
    }, [id, idValido])

    useEffect(() => {
        document.title = vacante ? `${vacante.titulo} | AMAC` : 'Vacante | AMAC'
    }, [vacante])

    useEffect(() => {
        if (!candidatoId) return

        let ignorar = false

        obtenerVacantesAplicadas(candidatoId).then((ids) => {
            if (!ignorar) setAplicadas(ids)
        })

        return () => {
            ignorar = true
        }
    }, [candidatoId])

    async function manejarPostular() {
        const resultado = await postular(vacante.id, perfil.id)

        if (resultado.ok) {
            setAplicadas((anteriores) => [...anteriores, vacante.id])
        }

        return resultado
    }

    const noDisponible = (
        <div role="status">
            <h1 className="titulo-pagina">Vacante no disponible</h1>
            <p>Esta vacante no existe o ya no está disponible.</p>
        </div>
    )

    let contenido

    if (!idValido) {
        contenido = noDisponible
    } else if (cargando) {
        contenido = <p role="status">Cargando vacante…</p>
    } else if (hayError) {
        contenido = (
            <p role="status">
                No pudimos cargar la vacante. Intenta de nuevo más tarde.
            </p>
        )
    } else if (!vacante) {
        contenido = noDisponible
    } else {
        contenido = (
            <InfoVacante
                vacante={vacante}
                estado={estado}
                yaAplico={candidatoId !== null && aplicadas.includes(vacante.id)}
                onPostular={manejarPostular}
            />
        )
    }

    return (
        <div className="pagina-vacantes">
            <Decoracion />

            <div className="atras-detalle">
                <Link to="/" className="btn btn-secundario">
                    Atrás
                </Link>
            </div>

            <div className="contenedor">{contenido}</div>
        </div>
    )
}

export default DetalleVacante