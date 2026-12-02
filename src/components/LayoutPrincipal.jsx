import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function LayoutPrincipal() {
  return (
    <>
      <Header />
      <main id="principal" className="principal contenido-principal">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
