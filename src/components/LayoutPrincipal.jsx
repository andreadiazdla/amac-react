
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function LayoutPrincipal() {

    return (
        <div className="layout-principal">
            <Header />

            <main id="principal" className="principal contenido-principal" tabIndex={-1}>
                <Outlet />
            </main>

            <Footer />
        </div>
    )

}
