import type { Product } from "../data/products"
import { useCart } from "../context/CartContext"

interface Props {  //interface declaracion
  product: Product
}

function ProductCard({ product }: Props) {
  const { addToCart } = useCart()

  return (
    <div
      className="
        bg-white
        rounded-2xl
        overflow-hidden
        shadow-lg
        hover:scale-105
        transition
        duration-300
      "
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-5">
        <h3 className="text-2xl font-bold mb-2">
          {product.name}
        </h3>

        <p className="text-gray-600 mb-4">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-yellow-700">
            ${product.price}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="
              bg-[#3E2723]
              text-white
              px-4
              py-2
              rounded-lg
              hover:bg-[#5D4037]
              transition
            "
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
