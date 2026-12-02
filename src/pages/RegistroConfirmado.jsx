import { Link, useLocation } from 'react-router-dom'

export default function RegistroConfirmado() {
  const { state } = useLocation()
  const confirmarCorreo = state?.confirmarCorreo

  return (
    <main
      id="principal"
      className="panel-formulario panel-formulario-centrado panel-formulario-decorado"
    >
      <div className="contenedor">
        <div className="formulario-encabezado">
          <h1>{confirmarCorreo ? 'Confirma tu correo electrónico' : 'Tu cuenta ha sido creada'}</h1>
          <p>
            {confirmarCorreo
              ? 'Revisa tu bandeja de entrada y la carpeta de correo no deseado. Abre el enlace de confirmación antes de iniciar sesión.'
              : 'Gracias por registrarte en AMAC.'}
          </p>
        </div>
        <Link className="btn btn-secundario" to={confirmarCorreo ? '/login' : '/empresa/vacantes'}>
          {confirmarCorreo ? 'Iniciar sesión' : 'Ir a mis vacantes'}
        </Link>
      </div>
    </main>
  )
}
