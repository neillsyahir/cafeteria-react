function Hero() {
  return (
    <section
      className="
        h-screen
        bg-[url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085')]
        bg-cover
        bg-center
        flex
        items-center
        justify-center
      "
    >
      <div className="bg-black/50 p-10 rounded-2xl text-center text-white max-w-2xl">
        <h2 className="text-5xl md:text-7xl font-bold mb-6">
          Café Premium
        </h2>

        <p className="text-lg md:text-2xl mb-8">
          Disfruta los mejores granos seleccionados del mundo.
        </p>

        <button
          className="
            bg-yellow-600
            hover:bg-yellow-500
            px-8
            py-4
            rounded-xl
            text-xl
            transition
          "
        >
          Ver Menú
        </button>
      </div>
    </section>
  )
}

export default Hero
