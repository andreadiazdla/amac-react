import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import TarjetaVacante from '../components/TarjetaVacante'
import BarraBusqueda from '../components/BarraBusqueda'
import { useAuth } from '../context/AuthContext'
import AvisoCuenta from '../components/AvisoCuenta'
import { estadoUsuario, obtenerVacantesAplicadas, postular } from '../lib/postulacion'
import Decoracion from '../components/Decoracion'

function ListadoVacantes() {
    const [vacantes, setVacantes] = useState([])
    const [cargando, setCargando] = useState(true)
    const [hayError, setHayError] = useState(false)
    const [busqueda, setBusqueda] = useState('')
    const [horarios, setHorarios] = useState([])
    const [categorias, setCategorias] = useState([])

    const { perfil, cargando: cargandoSesion } = useAuth()
    const estado = estadoUsuario(perfil, cargandoSesion)
    const candidatoId = perfil?.rol === 'candidato' ? perfil.id : null
    const [aplicadas, setAplicadas] = useState([])
    const [reinicio, setReinicio] = useState(0)

    useEffect(() => {
        let ignorar = false

        async function cargarVacantes() {
            setCargando(true)
            setHayError(false)

            let consulta = supabase
                .from('vacantes')
                .select('*, empresa:perfiles(nombre)')
                .eq('estado', 'activa')
                .order('creada_en', { ascending: false })

            const termino = busqueda.replace(/[,()]/g, ' ').replace(/\s+/g, ' ').trim()

            if (termino) {
                consulta = consulta.or(
                    `titulo.ilike.%${termino}%,ubicacion.ilike.%${termino}%`
                )
            }

            if (horarios.length > 0) {
                consulta = consulta.in('horario', horarios)
            }

            if (categorias.length > 0) {
                consulta = consulta.in('categoria', categorias)
            }

            const { data, error } = await consulta

            if (ignorar) return

            if (error) {
                setHayError(true)
            } else {
                setVacantes(data)
            }

            setCargando(false)
        }

        cargarVacantes()

        return () => {
            ignorar = true
        }
    }, [busqueda, horarios, categorias])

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

    useEffect(() => {
        document.title = 'Buscar empleos | AMAC'
    }, [])

    const hayFiltros = busqueda !== '' || horarios.length > 0 || categorias.length > 0

    function limpiarFiltros() {
        setBusqueda('')
        setHorarios([])
        setCategorias([])
        setReinicio((anterior) => anterior + 1)
    }

    async function manejarPostular(vacanteId) {
        const resultado = await postular(vacanteId, perfil.id)

        if (resultado.ok) {
            setAplicadas((anteriores) => [...anteriores, vacanteId])
        }

        return resultado
    }

    let contenido

    if (cargando) {
        contenido = <p role="status">Cargando vacantes…</p>
    } else if (hayError) {
        contenido = (
        <p role="status">
            No pudimos cargar las vacantes. Intenta de nuevo más tarde.
        </p>
        )
    } else if (vacantes.length === 0) {
        contenido = (
            <div className="sin-resultados">
                <img
                    className="ilustracion"
                    src="/img/sin-vacantes.png"
                    width="450"
                    height="356"
                    alt=""
                />

                <section className="aviso aviso-info" role="status">
                    <h2 className="aviso-titulo">No hay vacantes para mostrar</h2>

                    {hayFiltros ? (
                        <p>
                            No encontramos vacantes con esas palabras o filtros. Prueba
                            cambiando lo que escribiste en el buscador o los filtros de
                            horario y categoría.
                        </p>
                    ) : (
                        <p>Por ahora no hay vacantes disponibles. Vuelve pronto.</p>
                    )}

                    {hayFiltros && (
                        <button
                            type="button"
                            className="btn btn-primario"
                            onClick={limpiarFiltros}
                        >
                            Ver todas las vacantes
                        </button>
                    )}
                </section>
            </div>
        )
    } else {
        contenido = (
        <section className="vacantes" aria-label="Listado de vacantes">
            {vacantes.map((vacante) => (
                <TarjetaVacante
                    key={vacante.id}
                    vacante={vacante} 
                    estado={estado}
                    yaAplico={candidatoId !== null && aplicadas.includes(vacante.id)}
                    onPostular={() => manejarPostular(vacante.id)}
                />
            ))}
        </section>
        )
    }

    return (
        <div className="pagina-vacantes">
            <Decoracion />

            <h1 className="titulo-pagina titulo-vacantes">Vacantes disponibles</h1>
            <p className="descripcion-vacantes">
                Empresas que valoran tu experiencia. Busca por puesto o ubicación, o usa los filtros.
            </p>
            <BarraBusqueda
                key={reinicio}
                horarios={horarios}
                categorias={categorias}
                hayFiltros={hayFiltros}
                onBuscar={setBusqueda}
                onCambiarHorarios={setHorarios}
                onCambiarCategorias={setCategorias}
                onLimpiar={limpiarFiltros}
            />
            <AvisoCuenta estado={estado} />
            {contenido}
        </div>
    )
}

export default ListadoVacantes