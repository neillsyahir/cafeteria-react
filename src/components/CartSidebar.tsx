import { useCart } from "../context/CartContext"

import CartItem from "./CartItem"

function CartSidebar() {
  const { cart, total } = useCart()

  return (
    <aside
      className="
        fixed
        right-0
        top-0
        w-[350px]
        h-screen
        bg-white
        shadow-2xl
        p-6
        z-50
        overflow-y-auto
      "
    >
      <h2 className="text-3xl font-bold mb-8">
        🛒 Carrito
      </h2>

      <div className="space-y-6">
        {cart.length === 0 ? (
          <p>No hay productos.</p>
        ) : (
          cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
            />
          ))
        )}
      </div>

      <div className="mt-10 border-t pt-6">
        <h3 className="text-2xl font-bold">
          Total: ${total.toFixed(2)}
        </h3>

        <button
          className="
            w-full
            mt-5
            bg-[#3E2723]
            text-white
            py-4
            rounded-xl
            hover:bg-[#5D4037]
            transition
          "
        >
          Finalizar Compra
        </button>
      </div>
    </aside>
  )
}

export default CartSidebar
