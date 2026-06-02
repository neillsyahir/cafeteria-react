import { Link } from "react-router-dom"
import CartButton from "./CartButton"

function Navbar() {
  return (
    <nav
      className="
        w-full
        bg-[#3E2723]
        text-white
        px-8
        py-4
        flex
        items-center
        justify-between
        fixed
        top-0
        z-50
      "
    >
      <Link
        to="/"
        className="text-2xl font-bold"
      >
        ☕ CoffeeShop
      </Link>

      <ul className="hidden md:flex gap-8 text-lg">
        <li>
          <Link
            to="/"
            className="hover:text-yellow-300 transition"
          >
            Inicio
          </Link>
        </li>

        <li>
          <Link
            to="/menu"
            className="hover:text-yellow-300 transition"
          >
            Menú
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className="hover:text-yellow-300 transition"
          >
            Nosotros
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className="hover:text-yellow-300 transition"
          >
            Contacto
          </Link>
        </li>
      </ul>

      <button className="bg-yellow-600 px-5 py-2 rounded-lg hover:bg-yellow-500 transition">
        Ordenar
      </button>
    </nav>
  )
}

export default Navbar
