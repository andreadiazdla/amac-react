import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Campo({ id, etiqueta, valor, onCambio, error, tipo = 'text', extra = null, ...resto }) {
  return (
    <div className={`campo-formulario ${error ? 'campo-formulario-invalido' : ''}`}>
      <label htmlFor={id}>
        {etiqueta} <span aria-hidden="true">*</span>
      </label>
      <input
        className="campo-formulario-entrada"
        id={id}
        name={id}
        type={tipo}
        value={valor}
        onChange={(e) => onCambio(e.target.value)}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}Error` : undefined}
        {...resto}
      />
      {error && <p className="campo-formulario-error" id={`${id}Error`}>{error}</p>}
      {extra}
    </div>
  )
}

export default function RegistroEmpresa() {
  const navigate = useNavigate()

  const [datos, setDatos] = useState({
    nombre: '', giro: '', telefono: '', correo: '', contrasena: '', confirmar: '',
  })
  const [verContrasena, setVerContrasena] = useState(false)
  const [errores, setErrores] = useState({})
  const [errorServidor, setErrorServidor] = useState('')
  const [enviando, setEnviando] = useState(false)

  const cambiar = (campo) => (valor) => setDatos((d) => ({ ...d, [campo]: valor }))

  function validar() {
    const e = {}
    if (!datos.nombre.trim()) e.nombre = 'El nombre de la empresa es obligatorio.'
    if (!datos.giro.trim()) e.giro = 'El giro de la empresa es obligatorio.'

    if (!datos.telefono.trim()) e.telefono = 'El teléfono es obligatorio.'
    else if (datos.telefono.replace(/\D/g, '').length < 10) e.telefono = 'Escribe un teléfono de 10 dígitos.'

    const correo = datos.correo.trim()
    if (!correo) e.correo = 'El correo electrónico es obligatorio.'
    else if (!/^\S+@\S+\.\S+$/.test(correo)) e.correo = 'Escribe un correo válido, por ejemplo empresa@correo.com.'

    if (datos.contrasena.length < 6) e.contrasena = 'La contraseña debe tener al menos 6 caracteres.'
    if (datos.confirmar !== datos.contrasena) e.confirmar = 'Las contraseñas no coinciden.'
    return e
  }

  async function manejarEnvio(evento) {
    evento.preventDefault()
    const e = validar()
    setErrores(e)
    setErrorServidor('')
    if (Object.keys(e).length > 0) return

    setEnviando(true)
    // Los datos extra viajan en options.data y el trigger crear_perfil() los guarda en "perfiles"
    const { data, error } = await supabase.auth.signUp({
      email: datos.correo.trim(),
      password: datos.contrasena,
      options: {
        data: {
          rol: 'empresa',
          nombre: datos.nombre.trim(),
          giro: datos.giro.trim(),
          telefono: datos.telefono.trim(),
        },
      },
    })
    setEnviando(false)

    if (error) {
      if (error.code === 'user_already_exists' || /already registered/i.test(error.message)) {
        setErrores({ correo: 'Este correo ya está registrado. Inicia sesión o usa otro correo.' })
      } else {
        setErrorServidor('No pudimos crear tu cuenta. Inténtalo de nuevo en unos minutos.')
      }
      return
    }
    navigate('/registro-confirmado', {
      replace: true,
      state: { confirmarCorreo: !data.session },
    })
  }

  const hayErrores = Object.keys(errores).length > 0
  const botonVer = (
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
  )

  return (
    <main id="principal" className="panel-formulario">
      <div className="contenedor">
        <div className="formulario-encabezado">
          <h1>Crea una cuenta</h1>
          <p>Ingresa los datos de la empresa para crear una cuenta.</p>
        </div>

        <form className="formulario" onSubmit={manejarEnvio} noValidate>
          <Campo id="nombre" etiqueta="Nombre de la empresa" autoComplete="organization"
            placeholder="Escribe el nombre de la empresa"
            valor={datos.nombre} onCambio={cambiar('nombre')} error={errores.nombre} />
          <Campo id="giro" etiqueta="Giro"
            placeholder="Escribe el giro de la empresa"
            valor={datos.giro} onCambio={cambiar('giro')} error={errores.giro} />

          <section className="formulario-seccion" aria-labelledby="datosContacto">
            <h2 id="datosContacto">Datos de contacto</h2>
            <Campo id="telefono" etiqueta="Teléfono" tipo="tel" autoComplete="tel" inputMode="tel"
              placeholder="8112345678"
              valor={datos.telefono} onCambio={cambiar('telefono')} error={errores.telefono} />
            <Campo id="correo" etiqueta="Correo electrónico" tipo="email" autoComplete="email"
              placeholder="empresa@correo.com"
              valor={datos.correo} onCambio={cambiar('correo')} error={errores.correo} />
            <Campo id="contrasena" etiqueta="Crea una contraseña"
              tipo={verContrasena ? 'text' : 'password'} autoComplete="new-password"
              placeholder="Crea una contraseña"
              valor={datos.contrasena} onCambio={cambiar('contrasena')} error={errores.contrasena}
              extra={botonVer} />
            <Campo id="confirmar" etiqueta="Confirma la contraseña"
              tipo={verContrasena ? 'text' : 'password'} autoComplete="new-password"
              placeholder="Confirma la contraseña"
              valor={datos.confirmar} onCambio={cambiar('confirmar')} error={errores.confirmar}
              extra={botonVer} />
          </section>

          {(hayErrores || errorServidor) && (
            <div className="aviso" role="alert">
              <p className="aviso-titulo">¡Alto ahí!</p>
              <p>{errorServidor || Object.values(errores)[0]}</p>
            </div>
          )}

          <div className="grupo-botones">
            <Link className="btn btn-terciario grupo-botones-item" to="/login">Atrás</Link>
            <button type="submit" className="btn btn-primario grupo-botones-principal" disabled={enviando}>
              {enviando ? 'Registrando…' : 'Registrar la empresa'}
            </button>
          </div>

          <p className="fila-enlaces">
            <span>¿Ya tienes cuenta?</span>{' '}
            <Link className="enlace-destacado" to="/login">Inicia sesión</Link>
          </p>
          <p>
            <Link className="enlace-destacado" to="/registro">
              ¿Buscas empleo? Regístrate como candidato
            </Link>
          </p>
        </form>
      </div>
    </main>
  )
}
