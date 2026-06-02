import { ShoppingCart } from "lucide-react"

import { useCart } from "../context/CartContext"

function CartButton() {
  const { toggleCart, cart } = useCart()

  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  )

  return (
    <button
      onClick={toggleCart}
      className="
        relative
        bg-yellow-600
        p-3
        rounded-full
        hover:bg-yellow-500
        transition
      "
    >
      <ShoppingCart size={24} />

      {totalItems > 0 && (
        <span
          className="
            absolute
            -top-2
            -right-2
            bg-red-500
            text-white
            text-xs
            w-6
            h-6
            rounded-full
            flex
            items-center
            justify-center
          "
        >
          {totalItems}
        </span>
      )}
    </button>
  )
}

export default CartButton
