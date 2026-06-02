function Footer() {
  return (
    <footer className="bg-[#3E2723] text-white py-10 px-8">
      <div
        className="
          max-w-7xl
          mx-auto
          flex
          flex-col
          md:flex-row
          justify-between
          gap-8
        "
      >
        <div>
          <h2 className="text-3xl font-bold mb-3">
            ☕ CoffeeShop
          </h2>

          <p className="text-gray-300">
            Café premium para los amantes del buen sabor.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">
            Navegación
          </h3>

          <ul className="space-y-2 text-gray-300">
            <li>Inicio</li>
            <li>Menú</li>
            <li>Nosotros</li>
            <li>Contacto</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">
            Contacto
          </h3>

          <p className="text-gray-300">
            coffeeshop@email.com
          </p>

          <p className="text-gray-300">
            +591 77777777
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
