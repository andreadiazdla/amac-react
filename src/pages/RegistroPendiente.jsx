import { Link } from 'react-router-dom'

export default function RegistroPendiente() {
  return (
    <main id="principal" className="panel-formulario">
      <div className="contenedor">
        <div className="formulario-encabezado">
          <h1>¡Registro exitoso!</h1>
          <p>Gracias por registrarte en AMAC.</p>
        </div>

        <div className="aviso aviso-info" role="status">
          <p className="aviso-titulo">AMAC revisará tu cuenta</p>
          <p>
            Mientras tanto, puedes ver todas las vacantes disponibles. Podrás
            postularte cuando AMAC apruebe tu registro.
          </p>
        </div>

        <Link className="btn btn-primario" to="/">Ver vacantes</Link>
      </div>
    </main>
  )
}