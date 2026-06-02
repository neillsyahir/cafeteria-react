import ProductCard from "./ProductCard"
import { products } from "../data/products"

function Products() {
  return (
    <section className="py-20 px-8 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-14 text-[#3E2723]">
          Nuestro Menú
        </h2>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-10
          "
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
