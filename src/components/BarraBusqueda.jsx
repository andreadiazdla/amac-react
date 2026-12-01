import { Search } from 'lucide-react'
import { useState } from 'react'

function BarraBusqueda({ onBuscar }) {
    const [texto, setTexto] = useState('')

    function enviar(evento) {
        evento.preventDefault()
        onBuscar(texto.trim())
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

                <button className="btn btn-primario buscar-boton" type="submit">
                    <span>Buscar</span>
                    <Search className="icono" aria-hidden="true" />
                </button>
            </form>
        </div>
    )
}

export default BarraBusqueda