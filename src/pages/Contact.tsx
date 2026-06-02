function Contact() {
  return (
    <section className="min-h-screen px-8 py-32 bg-[#f5f5f5]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-10 text-[#3E2723]">
          Contacto
        </h1>

        <form className="bg-white p-8 rounded-2xl shadow-lg">
          <div className="mb-6">
            <label className="block mb-2 font-semibold">
              Nombre
            </label>

            <input
              type="text"
              className="
                w-full
                border
                border-gray-300
                rounded-lg
                p-4
                outline-none
                focus:border-[#3E2723]
              "
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-semibold">
              Email
            </label>

            <input
              type="email"
              className="
                w-full
                border
                border-gray-300
                rounded-lg
                p-4
                outline-none
                focus:border-[#3E2723]
              "
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-semibold">
              Mensaje
            </label>

            <textarea
              rows={5}
              className="
                w-full
                border
                border-gray-300
                rounded-lg
                p-4
                outline-none
                focus:border-[#3E2723]
              "
            />
          </div>

          <button
            className="
              bg-[#3E2723]
              text-white
              px-8
              py-4
              rounded-xl
              hover:bg-[#5D4037]
              transition
            "
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
