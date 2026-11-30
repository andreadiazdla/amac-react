import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import TarjetaVacante from '../components/TarjetaVacante'

function ListadoVacantes() {
    const [vacantes, setVacantes] = useState([])
    const [cargando, setCargando] = useState(true)
    const [hayError, setHayError] = useState(false)

    useEffect(() => {
        async function cargarVacantes() {
        const { data, error } = await supabase
            .from('vacantes')
            .select('*, empresa:perfiles(nombre)')
            .eq('estado', 'activa')
            .order('creada_en', { ascending: false })

        if (error) {
            setHayError(true)
        } else {
            setVacantes(data)
        }

        setCargando(false)
        }

        cargarVacantes()
    }, [])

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
        <div className="contenedor">
        <h1 className="titulo-pagina">Vacantes disponibles</h1>
        {contenido}
        </div>
    )
}

export default ListadoVacantes