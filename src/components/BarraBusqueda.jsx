import { CalendarDays, LayoutGrid, Search } from 'lucide-react'
import { useState } from 'react'
import FiltroOpciones from './FiltroOpciones'
import { opcionesCategoria, opcionesHorario } from '../lib/opciones'

function BarraBusqueda({
    horarios,
    categorias,
    hayFiltros,
    onBuscar,
    onCambiarHorarios,
    onCambiarCategorias,
    onLimpiar,
}) {
    const [texto, setTexto] = useState('')

    function enviar(evento) {
        evento.preventDefault()
        onBuscar(texto.trim())
    }

    function limpiar() {
        setTexto('')
        onLimpiar()
    }

    return (
        <div className="herramientas">
            <form className="buscador" role="search" onSubmit={enviar}>
                <input
                    id="palabras-clave"
                    type="search"
                    value={texto}
                    onChange={(evento) => setTexto(evento.target.value)}
                    placeholder="Palabras clave..."
                    aria-label="Buscar por puesto o ubicación"
                />

                <span className="separador" aria-hidden="true"></span>

                <button 
                    className="btn btn-primario buscar-boton" 
                    type="submit"
                    aria-label="Buscar"
                >
                    <span>Buscar</span>
                    <Search className="icono" aria-hidden="true" />
                </button>
            </form>

            <div className="filtros" role="group" aria-label="Filtros de vacantes">
                <FiltroOpciones
                    titulo="Horarios"
                    icono={CalendarDays}
                    opciones={opcionesHorario}
                    seleccionadas={horarios}
                    onAplicar={onCambiarHorarios}
                />

                <FiltroOpciones
                    titulo="Categorías"
                    icono={LayoutGrid}
                    opciones={opcionesCategoria}
                    seleccionadas={categorias}
                    onAplicar={onCambiarCategorias}
                />

                {hayFiltros && (
                    <button type="button" className="btn btn-terciario" onClick={limpiar}>
                        Limpiar filtros
                    </button>
                )}
            </div>
        </div>
    )
}

export default BarraBusqueda