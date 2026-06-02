import { CartItem as Item } from "../context/CartContext"

import { useCart } from "../context/CartContext"

interface Props {
  item: Item
}

function CartItem({ item }: Props) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart()

  return (
    <div className="flex gap-4 border-b pb-4">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 object-cover rounded-lg"
      />

      <div className="flex-1">
        <h3 className="font-bold">
          {item.name}
        </h3>

        <p className="text-gray-500">
          ${item.price}
        </p>

        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={() =>
              decreaseQuantity(item.id)
            }
            className="bg-gray-200 px-3 rounded"
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() =>
              increaseQuantity(item.id)
            }
            className="bg-gray-200 px-3 rounded"
          >
            +
          </button>
        </div>
      </div>

      <button
        onClick={() =>
          removeFromCart(item.id)
        }
        className="text-red-500"
      >
        X
      </button>
    </div>
  )
}

export default CartItem
