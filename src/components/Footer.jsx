
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Footer() {
  const { perfil } = useAuth()
  const esEmpresa = perfil?.rol === 'empresa'

  return (
    <footer className="pie" id="contacto">
      <div className="contenedor pie-contenido">

        <section className="pie-identidad">
          <h2 className="pie-titulo">AMAC</h2>
          <p className="pie-texto">
            Nuevas oportunidades para seguir creciendo.
          </p>
        </section>

        <nav aria-label="Secciones del pie de página">
          <h2 className="pie-titulo">Explora</h2>

          <ul className="pie-lista">
            <li>
              <NavLink to={esEmpresa ? '/empresa-vacantes' : '/'} end className="pie-enlace">
                {esEmpresa ? 'Mis vacantes' : 'Empleos'}
              </NavLink>
            </li>

            <li>
              <NavLink to={esEmpresa ? '/solicitudes-recibidas' : '/mis-solicitudes'} className="pie-enlace">
                Solicitudes
              </NavLink>
            </li>

            {!esEmpresa && (
              <li>
                <NavLink to="/login" className="pie-enlace">
                  Mi perfil
                </NavLink>
              </li>
            )}
          </ul>
        </nav>

        <nav aria-label="Información de AMAC">
          <h2 className="pie-titulo">Información</h2>

          <ul className="pie-lista">
            <li>
              <a
                className="pie-enlace"
                href="https://www.somosamac.org/"
              >
                Sobre AMAC
              </a>
            </li>

            <li>
              <NavLink
                className="pie-enlace"
                to="/empresa-vacantes"
              >
                Para empresas
              </NavLink>
            </li>
          </ul>

        </nav>


        <section className="pie-ayuda">
          <h2 className="pie-titulo">Ayuda</h2>
          <p className="pie-texto">
            ¿Necesitas ayuda con la plataforma?
          </p>
          <p className="pie-texto">
            Teléfono: 81 0000 0000
          </p>
        </section>

        <p className="pie-legal">
          <small>© 2026 AMAC</small>
        </p>

      </div>
    </footer>
  )
}

export default Footer
