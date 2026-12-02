import { X } from 'lucide-react'
import { useId, useRef, useState } from 'react'

function FiltroOpciones({ titulo, icono: Icono, opciones, seleccionadas, onAplicar}) {
    const dialogoRef = useRef(null)
    const [borrador, setBorrador] = useState([])
    const idTitulo = useId()

    const cantidad = seleccionadas.length
    const textoBoton = cantidad > 0 ? `${titulo} (${cantidad})` : titulo

    function abrir() {
        setBorrador(seleccionadas)
        dialogoRef.current.showModal()
    }

    function cerrar() {
        dialogoRef.current.close()
    }

    function alternar(opcion) {
        if (borrador.includes(opcion)) {
            setBorrador(borrador.filter((elegida) => elegida !== opcion))
        } else {
            setBorrador([...borrador,opcion])
        }
    }

    function aplicar(evento) {
        evento.preventDefault()
        onAplicar(borrador)
        cerrar()
    }

    return (
        <>
            <button
                type="button"
                className={`btn ${cantidad > 0 ? 'btn-secundario' : 'btn-primario'}`}
                aria-haspopup="dialog"
                onClick={abrir}
            >
                <Icono className="icono" aria-hidden="true" />
                <span>{textoBoton}</span>
            </button>

            <dialog
                ref={dialogoRef}
                className="filtro-dialogo"
                aria-labelledby={idTitulo}
            >
                <form onSubmit={aplicar}>
                    <div className="filtro-encabezado">
                        <h2 id={idTitulo}>{titulo}</h2>

                        <button
                            type="button"
                            className="btn btn-terciario filtro-cerrar"
                            aria-label="Cerrar sin aplicar"
                            onClick={cerrar}
                        >
                            <X className="icono" aria-hidden="true" />
                        </button>
                    </div>

                    <div
                        className="filtro-opciones"
                        role="group"
                        aria-labelledby={idTitulo}
                    >
                        {opciones.map((opcion) => (
                            <label key={opcion} className="filtro-opcion">
                                <input
                                    type="checkbox"
                                    checked={borrador.includes(opcion)}
                                    onChange={() => alternar(opcion)}
                                />
                                <span>{opcion}</span>
                            </label>
                        ))}
                    </div>

                    <div className="filtro-acciones">
                        <button
                            type="button"
                            className="btn btn-terciario"
                            onClick={() => setBorrador([])}
                        >
                            Quitar selección
                        </button>

                        <button type="submit" className="btn btn-primario">
                            Aplicar filtros
                        </button>
                    </div>
                </form>
            </dialog>
        </>
    )
}

export default FiltroOpciones