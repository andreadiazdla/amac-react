import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import TarjetaVacante from '../components/TarjetaVacante'
import BarraBusqueda from '../components/BarraBusqueda'

function ListadoVacantes() {
    const [vacantes, setVacantes] = useState([])
    const [cargando, setCargando] = useState(true)
    const [hayError, setHayError] = useState(false)
    const [busqueda, setBusqueda] = useState('')
    const [horarios, setHorarios] = useState([])
    const [categorias, setCategorias] = useState([])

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

        return ()=> {
            ignorar = true
        }
    }, [busqueda, horarios, categorias])

    useEffect(() => {
        document.title = 'Buscar Empleos | AMAC'
    }, [])

    const hayFiltros = busqueda !== '' || horarios.length > 0 || categorias.length > 0

    function limpiarFiltros() {
        setBusqueda('')
        setHorarios([])
        setCategorias([])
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
        contenido = <p role="status">No hay vacantes para mostrar.</p>
    } else {
        contenido = (
        <section className="vacantes" aria-label="Listado de vacantes">
            {vacantes.map((vacante) => (
                <TarjetaVacante key={vacante.id} vacante={vacante} />
            ))}
        </section>
        )
    }

    return (
        <div>
        <h1 className="titulo-pagina titulo-vacantes">Vacantes disponibles</h1>
        <BarraBusqueda 
            horarios={horarios}
            categorias={categorias}
            hayFiltros={hayFiltros}
            onBuscar={setBusqueda}
            onCambiarHorarios={setHorarios}
            onCambiarCategorias={setCategorias}
            onLimpiar={limpiarFiltros}
            />
        {contenido}
        </div>
    )
}

export default ListadoVacantes