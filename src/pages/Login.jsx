import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

const RUTA_EMPRESA = '/empresa/vacantes'
export default function Login() {
  const navigate = useNavigate()
  const { perfil } = useAuth()

  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [verContrasena, setVerContrasena] = useState(false)
  const [errores, setErrores] = useState({})
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)

 useEffect(() => {
  if (perfil) {
    navigate(perfil.rol === 'empresa' ? RUTA_EMPRESA : '/', { replace: true })
  }
}, [perfil, navigate])

  async function manejarEnvio(evento) {
    evento.preventDefault()
    setMensaje('')

    const nuevos = {}
    if (!correo.trim()) nuevos.correo = 'El correo electrónico es un campo obligatorio.'
    if (!contrasena) nuevos.contrasena = 'La contraseña es un campo obligatorio.'
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) return

    setEnviando(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: correo.trim(),
      password: contrasena,
    })
    setEnviando(false)

    // Mensaje genérico: no decir si falló el correo o la contraseña (RF-008)
    if (error) setMensaje('Correo o contraseña incorrectos.')
  }

  return (
    <main id="principal" className="panel-formulario">
      <div className="contenedor">
        <div className="formulario-encabezado">
          <h1>Iniciar sesión</h1>
          <p>Ingresa tus datos para entrar a tu cuenta.</p>
        </div>

        {mensaje && (
          <div className="aviso" role="alert">
            <p className="aviso-titulo">No pudimos iniciar sesión</p>
            <p>{mensaje}</p>
          </div>
        )}

        <form className="formulario" onSubmit={manejarEnvio} noValidate>
          <div className={`campo-formulario ${errores.correo ? 'campo-formulario-invalido' : ''}`}>
            <label htmlFor="correo">
              Introduce tu correo electrónico <span aria-hidden="true">*</span>
            </label>
            <input
              className="campo-formulario-entrada"
              type="email"
              id="correo"
              name="correo"
              autoComplete="email"
              placeholder="ejemplo@gmail.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              aria-invalid={errores.correo ? 'true' : undefined}
              aria-describedby={errores.correo ? 'correoError correoAyuda' : 'correoAyuda'}
            />
            {errores.correo && (
              <p className="campo-formulario-error" id="correoError">{errores.correo}</p>
            )}
            <p className="campo-formulario-ayuda" id="correoAyuda">
              Este es el correo con el que creaste tu cuenta.
            </p>
          </div>

          <div className={`campo-formulario ${errores.contrasena ? 'campo-formulario-invalido' : ''}`}>
            <label htmlFor="contrasena">
              Introduce tu contraseña <span aria-hidden="true">*</span>
            </label>
            <input
              className="campo-formulario-entrada"
              type={verContrasena ? 'text' : 'password'}
              id="contrasena"
              name="contrasena"
              autoComplete="current-password"
              placeholder="Introduce tu contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              aria-invalid={errores.contrasena ? 'true' : undefined}
              aria-describedby={errores.contrasena ? 'contrasenaError' : undefined}
            />
            {errores.contrasena && (
              <p className="campo-formulario-error" id="contrasenaError">{errores.contrasena}</p>
            )}
            <div className="fila-enlaces">
              <button
                type="button"
                className="enlace-accion"
                aria-pressed={verContrasena}
                onClick={() => setVerContrasena(!verContrasena)}
              >
                {verContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              </button>
            </div>
          </div>

          <button className="btn btn-primario" type="submit" disabled={enviando}>
            {enviando ? 'Entrando…' : 'Iniciar sesión'}
          </button>
        </form>

        <section className="formulario-seccion" aria-labelledby="sinCuenta">
          <h2 className="titulo-centrado" id="sinCuenta">¿Aún no tienes cuenta?</h2>
          <div className="grupo-botones">
            <Link className="btn btn-terciario grupo-botones-item" to="/registro-empresa">
              Soy empresa
            </Link>
            <Link className="btn btn-terciario grupo-botones-item" to="/registro">
              Soy candidato
            </Link>
          </div>
          <Link className="enlace-destacado enlace-destacado-centrado" to="/">
            Quiero ver las vacantes sin iniciar sesión
          </Link>
        </section>
      </div>
    </main>
  )
}
