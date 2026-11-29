import { Briefcase, ClipboardList, UserRound, Phone, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'


function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const cerrarMenu = () => setMenuAbierto(false)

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

            <div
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
            </div>
          </div>
        </div>

        <nav
          id="navegacion-principal"
          className={`menu ${menuAbierto ? 'menu-abierto' : ''}`}
          aria-label="Navegación principal"
        >
          <NavLink to="/" end onClick={cerrarMenu}>
            <Briefcase className="icono" aria-hidden="true" />
            <span>Empleos</span>
          </NavLink>

          <NavLink to="/mis-solicitudes" onClick={cerrarMenu}>
            <ClipboardList className="icono" aria-hidden="true" />
            <span>Solicitudes</span>
          </NavLink>

          <NavLink to="/mi-perfil" onClick={cerrarMenu}>
            <UserRound className="icono" aria-hidden="true" />
            <span>Mi perfil</span>
          </NavLink>
        </nav>
      </header>
    </>
  )
}

export default Header
