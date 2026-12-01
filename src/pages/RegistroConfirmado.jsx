import { Link } from 'react-router-dom'

export default function RegistroConfirmado() {
  return (
    <main
      id="principal"
      className="panel-formulario panel-formulario-centrado panel-formulario-decorado"
    >
      <div className="contenedor">
        <div className="formulario-encabezado">
          <h1>Tu cuenta ha sido creada</h1>
          <p>Gracias por registrarte en AMAC.</p>
        </div>
        <Link className="btn btn-secundario" to="/empresa/vacantes">
          Ir a mis vacantes
        </Link>
      </div>
    </main>
  )
}
