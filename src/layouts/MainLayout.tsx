import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function MainLayout() {
  return (
    <div>
      <Navbar />

      {/* Cambiado pr-[350px] por main simple para el nuevo carrito flotante */}
      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout