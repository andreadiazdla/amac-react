import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Campo({ id, etiqueta, valor, onCambio, error, tipo = 'text', requerido = true, extra = null, ...resto }) {
  return (
    <div className={`campo-formulario ${error ? 'campo-formulario-invalido' : ''}`}>
      <label htmlFor={id}>
        {etiqueta} {requerido && <span aria-hidden="true">*</span>}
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
        {...resto}/>
      {error && <p className="campo-formulario-error" id={`${id}Error`}>{error}</p>}
      {extra}
    </div>
  )
}

const experienciaVacia = () => ({
  id: crypto.randomUUID(), puesto: '', empresa: '', periodo: '', descripcion: '',
})

export default function RegistroCandidato() {
  const navigate = useNavigate()
  const tituloRef = useRef(null)

  const [paso, setPaso] = useState(1)
  const [datos, setDatos] = useState({
    correo: '', telefono: '', contrasena: '', confirmar: '',
    nombre: '', apellidos: '', edad: '', colonia: '',
  })
  const [verContrasena, setVerContrasena] = useState(false)

  const [sinExperiencia, setSinExperiencia] = useState(false)
  const [experiencias, setExperiencias] = useState([experienciaVacia()])
  const [habilidades, setHabilidades] = useState([])
  const [habilidadNueva, setHabilidadNueva] = useState('')
  const [terminos, setTerminos] = useState(false)
  const [privacidad, setPrivacidad] = useState(false)

  const [errores, setErrores] = useState({})
  const [errorServidor, setErrorServidor] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    tituloRef.current?.focus()
  }, [paso])

  const cambiar = (campo) => (valor) => setDatos((d) => ({ ...d, [campo]: valor }))

  function cambiarExperiencia(id, campo, valor) {
    setExperiencias((lista) => lista.map((x) => (x.id === id ? { ...x, [campo]: valor } : x)))
  }

  function agregarHabilidad() {
    const h = habilidadNueva.trim()
    if (h && !habilidades.some((x) => x.toLowerCase() === h.toLowerCase())) {
      setHabilidades([...habilidades, h])
    }
    setHabilidadNueva('')
  }

  //Validaciones
  function validarPaso1() {
    const e = {}
    const correo = datos.correo.trim()
    if (!correo) e.correo = 'El correo electrónico es obligatorio.'
    else if (!/^\S+@\S+\.\S+$/.test(correo)) e.correo = 'Escribe un correo válido, por ejemplo ejemplo@gmail.com.'

    if (!datos.telefono.trim()) e.telefono = 'El número telefónico es obligatorio.'
    else if (datos.telefono.replace(/\D/g, '').length < 10) e.telefono = 'Escribe un teléfono de 10 dígitos.'

    if (datos.contrasena.length < 6) e.contrasena = 'La contraseña debe tener al menos 6 caracteres.'
    if (datos.confirmar !== datos.contrasena) e.confirmar = 'Las contraseñas no coinciden.'

    if (!datos.nombre.trim()) e.nombre = 'El nombre es obligatorio.'
    if (!datos.apellidos.trim()) e.apellidos = 'Los apellidos son obligatorios.'

    const edad = Number(datos.edad)
    if (!datos.edad || !Number.isInteger(edad) || edad < 18 || edad > 120) {
      e.edad = 'Escribe una edad entre 18 y 120 años.'
    }
    if (!datos.colonia.trim()) e.colonia = 'La colonia es obligatoria.'
    return e
  }

  function validarPaso2() {
    const e = {}
    if (!sinExperiencia && !experiencias.some((x) => x.puesto.trim())) {
      e.experiencia = 'Agrega al menos un puesto o marca "Aún no tengo experiencia".'
    }
    if (!terminos) e.terminos = 'Debes aceptar los Términos y condiciones para registrarte.'
    if (!privacidad) e.privacidad = 'Debes aceptar el Aviso de privacidad para registrarte.'
    return e
  }

  
  function armarExperiencia() {
    if (sinExperiencia) return 'Sin experiencia'
    const trabajos = experiencias
      .filter((x) => x.puesto.trim())
      .map((x) => {
        const partes = [x.puesto.trim()]
        if (x.empresa.trim()) partes.push(`en ${x.empresa.trim()}`)
        if (x.periodo.trim()) partes.push(`(${x.periodo.trim()})`)
        let linea = partes.join(' ')
        if (x.descripcion.trim()) linea += `. ${x.descripcion.trim()}`
        return linea
      })
    const habs = habilidades.length ? `Habilidades: ${habilidades.join(', ')}` : ''
    return [...trabajos, habs].filter(Boolean).join('\n')
  }

  function siguiente() {
    const e = validarPaso1()
    setErrores(e)
    setErrorServidor('')
    if (Object.keys(e).length === 0) setPaso(2)
  }

  async function registrar() {
    const e = validarPaso2()
    setErrores(e)
    setErrorServidor('')
    if (Object.keys(e).length > 0) return

    setEnviando(true)

    const { error } = await supabase.auth.signUp({
      email: datos.correo.trim(),
      password: datos.contrasena,
      options: {
        data: {
          rol: 'candidato',
          nombre: `${datos.nombre.trim()} ${datos.apellidos.trim()}`,
          telefono: datos.telefono.trim(),
          edad: Number(datos.edad),
          colonia: datos.colonia.trim(),
          experiencia: armarExperiencia(),
        },
      },
    })
    setEnviando(false)

    if (error) {
      if (error.code === 'user_already_exists' || /already registered/i.test(error.message)) {
        setErrores({ correo: 'Este correo ya está registrado. Inicia sesión o usa otro correo.' })
        setPaso(1)
      } else {
        setErrorServidor('No pudimos crear tu cuenta. Inténtalo de nuevo en unos minutos.')
      }
      return
    }
    navigate('/registro-pendiente', { replace: true })
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    if (paso === 1) siguiente()
    else registrar()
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
          <h1 ref={tituloRef} tabIndex={-1}>
            {paso === 1 ? 'Crea una cuenta' : 'Tu experiencia cuenta'}
          </h1>
          <p>
            {paso === 1
              ? 'Ingresa tus datos para crear una cuenta.'
              : 'No te preocupes, puedes entrar sin experiencia.'}
          </p>
        </div>

        <form className="formulario" onSubmit={manejarEnvio} noValidate>
          {paso === 1 && (
            <>
              <Campo id="correo" etiqueta="Introduce tu correo electrónico" tipo="email"
                autoComplete="email" placeholder="ejemplo@gmail.com"
                valor={datos.correo} onCambio={cambiar('correo')} error={errores.correo} />
              <Campo id="telefono" etiqueta="Introduce tu número telefónico" tipo="tel"
                autoComplete="tel" inputMode="tel" placeholder="8112345678"
                valor={datos.telefono} onCambio={cambiar('telefono')} error={errores.telefono} />
              <Campo id="contrasena" etiqueta="Crea una contraseña"
                tipo={verContrasena ? 'text' : 'password'} autoComplete="new-password"
                placeholder="Crea una contraseña"
                valor={datos.contrasena} onCambio={cambiar('contrasena')} error={errores.contrasena}
                extra={botonVer} />
              <Campo id="confirmar" etiqueta="Confirma la contraseña"
                tipo={verContrasena ? 'text' : 'password'} autoComplete="new-password"
                placeholder="Confirma tu contraseña"
                valor={datos.confirmar} onCambio={cambiar('confirmar')} error={errores.confirmar}
                extra={botonVer} />

              <section className="formulario-seccion" aria-labelledby="conocerte">
                <div className="formulario-encabezado">
                  <h2 id="conocerte">Queremos conocerte</h2>
                  <p>Cuéntanos un poco más de ti.</p>
                </div>
                <Campo id="nombre" etiqueta="Nombre(s)" autoComplete="given-name"
                  placeholder="Escribe tu nombre"
                  valor={datos.nombre} onCambio={cambiar('nombre')} error={errores.nombre} />
                <Campo id="apellidos" etiqueta="Apellidos" autoComplete="family-name"
                  placeholder="Escribe tus apellidos"
                  valor={datos.apellidos} onCambio={cambiar('apellidos')} error={errores.apellidos} />
                <Campo id="edad" etiqueta="Edad" tipo="number" inputMode="numeric" min="18" max="120"
                  placeholder="Escribe tu edad"
                  valor={datos.edad} onCambio={cambiar('edad')} error={errores.edad} />
              </section>

              <section className="formulario-seccion" aria-labelledby="direccion">
                <div className="formulario-encabezado">
                  <h2 id="direccion">Dirección</h2>
                  <p>Al compartirnos tu colonia, podremos recomendarte vacantes más cercanas a ti.</p>
                </div>
                <Campo id="colonia" etiqueta="Colonia" autoComplete="address-level3"
                  placeholder="Escribe tu colonia"
                  valor={datos.colonia} onCambio={cambiar('colonia')} error={errores.colonia} />
              </section>

              <div className="aviso aviso-info">
                <p className="aviso-titulo">¡Ya casi acabas!</p>
                <p>Compartamos tu experiencia y tus habilidades.</p>
              </div>
            </>
          )}

          {paso === 2 && (
            <>
              <div className="casilla">
                <input className="casilla-entrada" type="checkbox" id="sinExperiencia"
                  checked={sinExperiencia} onChange={(e) => setSinExperiencia(e.target.checked)} />
                <label className="casilla-etiqueta" htmlFor="sinExperiencia">
                  Aún no tengo experiencia
                </label>
              </div>
              {errores.experiencia && (
                <p className="campo-formulario-error">{errores.experiencia}</p>
              )}

              {!sinExperiencia && (
                <>
                  {experiencias.map((exp, i) => (
                    <section className="tarjeta-experiencia" key={exp.id}
                      aria-labelledby={`experiencia-${exp.id}`}>
                      <div className="tarjeta-experiencia-encabezado">
                        <h2 id={`experiencia-${exp.id}`}>Experiencia laboral {i + 1}</h2>
                        {experiencias.length > 1 && (
                          <button type="button" className="enlace-accion"
                            aria-label={`Eliminar experiencia laboral ${i + 1}`}
                            onClick={() => setExperiencias(experiencias.filter((x) => x.id !== exp.id))}>
                            Eliminar
                          </button>
                        )}
                      </div>
                      <Campo id={`puesto-${exp.id}`} etiqueta="Puesto" requerido={false}
                        placeholder="Escribe tu puesto"
                        valor={exp.puesto} onCambio={(v) => cambiarExperiencia(exp.id, 'puesto', v)} />
                      <Campo id={`empresa-${exp.id}`} etiqueta="Empresa" requerido={false}
                        placeholder="Escribe tu empresa"
                        valor={exp.empresa} onCambio={(v) => cambiarExperiencia(exp.id, 'empresa', v)} />
                      <Campo id={`periodo-${exp.id}`} etiqueta="Periodo" requerido={false}
                        placeholder="Escribe el periodo en el que trabajaste ahí"
                        valor={exp.periodo} onCambio={(v) => cambiarExperiencia(exp.id, 'periodo', v)} />
                      <div className="campo-formulario">
                        <label htmlFor={`descripcion-${exp.id}`}>Descripción</label>
                        <textarea className="campo-formulario-entrada" id={`descripcion-${exp.id}`}
                          rows="4" value={exp.descripcion}
                          placeholder="Cuéntanos un poco más sobre tus responsabilidades en este trabajo"
                          onChange={(e) => cambiarExperiencia(exp.id, 'descripcion', e.target.value)} />
                      </div>
                    </section>
                  ))}
                  <button type="button" className="btn btn-terciario"
                    onClick={() => setExperiencias([...experiencias, experienciaVacia()])}>
                    + Agregar experiencia
                  </button>
                </>
              )}

              <section className="formulario-seccion" aria-labelledby="habilidades">
                <h2 id="habilidades">Agrega alguna habilidad</h2>
                {habilidades.length > 0 && (
                  <ul className="lista-chips" aria-label="Habilidades agregadas">
                    {habilidades.map((h) => (
                      <li className="chip" key={h}>
                        {h}{' '}
                        <button className="chip-quitar" type="button" aria-label={`Quitar habilidad ${h}`}
                          onClick={() => setHabilidades(habilidades.filter((x) => x !== h))}>
                          <svg className="chip-icono" aria-hidden="true" focusable="false"
                            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                            strokeLinecap="round">
                            <path d="M6 6l12 12M18 6L6 18" />
                          </svg>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <Campo id="habilidad" etiqueta="Agrega las habilidades que puedas aportar" requerido={false}
                  placeholder="Escribe una habilidad"
                  valor={habilidadNueva} onCambio={setHabilidadNueva}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); agregarHabilidad() } }} />
                <button type="button" className="btn btn-terciario" onClick={agregarHabilidad}>
                  Agregar habilidad
                </button>
              </section>

              <section className="formulario-seccion" aria-labelledby="antesCuenta">
                <div className="formulario-encabezado">
                  <h2 id="antesCuenta">Antes de crear tu cuenta</h2>
                  <p>Consulta los documentos y acepta ambos para completar el registro.</p>
                </div>
                <div className="casilla">
                  <input className="casilla-entrada" type="checkbox" id="terminos"
                    checked={terminos} onChange={(e) => setTerminos(e.target.checked)} />
                  <label className="casilla-etiqueta" htmlFor="terminos">
                    He leído y acepto los <a href="#">Términos y condiciones</a> (obligatorio).
                  </label>
                </div>
                {errores.terminos && <p className="campo-formulario-error">{errores.terminos}</p>}
                <div className="casilla">
                  <input className="casilla-entrada" type="checkbox" id="privacidad"
                    checked={privacidad} onChange={(e) => setPrivacidad(e.target.checked)} />
                  <label className="casilla-etiqueta" htmlFor="privacidad">
                    He leído y acepto el <a href="#">Aviso de privacidad</a> (obligatorio).
                  </label>
                </div>
                {errores.privacidad && <p className="campo-formulario-error">{errores.privacidad}</p>}
              </section>
            </>
          )}

          {(hayErrores || errorServidor) && (
            <div className="aviso" role="alert">
              <p className="aviso-titulo">¡Alto ahí!</p>
              <p>{errorServidor || 'No puedes continuar hasta que hayas llenado los campos obligatorios.'}</p>
            </div>
          )}

          <div className="grupo-botones">
            {paso === 1 ? (
              <>
                <Link className="btn btn-terciario grupo-botones-item" to="/login">Atrás</Link>
                <button type="button" className="btn btn-primario grupo-botones-principal" onClick={siguiente}>
                  Siguiente paso
                </button>
              </>
            ) : (
              <>
                <button type="button" className="btn btn-terciario grupo-botones-item"
                  onClick={() => { setErrores({}); setPaso(1) }}>
                  Atrás
                </button>
                <button type="submit" className="btn btn-primario grupo-botones-principal" disabled={enviando}>
                  {enviando ? 'Registrando…' : 'Registrarse'}
                </button>
              </>
            )}
          </div>
          <p className="fila-enlaces">
            <span>¿Ya tienes cuenta?</span>{' '}
            <Link className="enlace-destacado" to="/login">Inicia sesión</Link>
          </p>
        </form>
      </div>
    </main>
  )
}
