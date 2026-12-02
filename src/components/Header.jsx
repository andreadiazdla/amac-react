import { Briefcase, ClipboardList, UserRound, Phone, Menu, X, LogOut } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'


function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const cerrarMenu = () => setMenuAbierto(false)
  const navigate = useNavigate()
  const { sesion, perfil } = useAuth()

  const esEmpresa = perfil?.rol === 'empresa'

  async function cerrarSesion() {
  cerrarMenu()
  await supabase.auth.signOut()
  navigate('/')
}

  return (
    <>
      <a className="saltar-contenido" href="#principal">
        Saltar al contenido
      </a>

      <header className="header">
        <div className="barra">
          <Link to="/" className="logo" onClick={cerrarMenu}>
            <picture>
              <source
                media="(min-width: 48rem)"
                srcSet="/img/logo-amac.png"
              />
              <img src="/img/logo-movil.png" alt="AMAC" />
            </picture>
          </Link>

          <div className="acciones-header">
            <a
              href="#contacto"
              className="btn btn-contacto"
              onClick={cerrarMenu}
            >
              <Phone className="icono" aria-hidden="true" />
              <span>Contáctanos</span>
            </a>

            <button
              type="button"
              className="btn btn-menu"
              aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuAbierto}
              aria-controls="navegacion-principal"
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              {menuAbierto ? (
                <X className="icono" aria-hidden="true" />
              ) : (
                <Menu className="icono" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav
          id="navegacion-principal"
          className={`menu ${menuAbierto ? 'menu-abierto' : ''}`}
          aria-label="Navegación principal"
        >
          <NavLink to={esEmpresa ? '/empresa-vacantes' : '/'} end onClick={cerrarMenu}>
            <Briefcase className="icono" aria-hidden="true" />
            <span>{esEmpresa ? 'Mis vacantes' : 'Empleos'}</span>
          </NavLink>

          <NavLink to={esEmpresa ? '/solicitudes-recibidas' : '/mis-solicitudes'} onClick={cerrarMenu}>
            <ClipboardList className="icono" aria-hidden="true" />
            <span>Solicitudes</span>
          </NavLink>

          {sesion ? (
            <>
              {perfil && (
                <span className="menu-usuario">
                  <UserRound className="icono" aria-hidden="true" />
                  <span>{perfil.nombre}</span>
                </span>
              )}
              <button type="button" className="menu-cerrar-sesion" onClick={cerrarSesion}>
                <LogOut className="icono" aria-hidden="true" />
                <span>Cerrar sesión</span>
              </button>
            </>
          ) : (
            <NavLink to="/login" onClick={cerrarMenu}>
              <UserRound className="icono" aria-hidden="true" />
              <span>Iniciar sesión</span>
            </NavLink>
          )}
        </nav>
      </header>
    </>
  )
}

export default Header
