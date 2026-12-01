import { Link, Outlet } from 'react-router-dom'
import { Phone } from 'lucide-react'
import Header from './Header'

export default function LayoutAuth() {
  return (
    <div className="login">
      <Header />

      <aside className="panel-marca" aria-label="Acerca de AMAC">
        <Link className="panel-marca-logo-enlace" to="/">
          <img
            className="panel-marca-logo"
            src="/img/logo-amac-blanco.png"
            width="291"
            height="75"
            alt="AMAC, Asociación de Mayores A.C. Ir al inicio"
          />
        </Link>

        <div className="panel-marca-texto">
          <p className="panel-marca-etiqueta">BOLSA DE TRABAJO PARA MAYORES</p>
          <p className="panel-marca-lema">
            Envejecer es <span className="texto-coral">vivir.</span>
          </p>
          <p className="panel-marca-descripcion">
            Buscando un cambio cultural para el buen envejecimiento de las personas.
          </p>
        </div>

        <a className="btn btn-secundario panel-marca-boton" href="tel:+528100000000">
           <Phone className="icono" size={19} aria-hidden="true" />
          Contáctanos
          </a>
      </aside>

      <Outlet />
    </div>
  )
}
