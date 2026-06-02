export interface Product {
  id: number
  name: string
  price: number
  image: string
  description: string
}

export const products: Product[] = [
  {
    id: 1,
    name: "Cappuccino",
    price: 4.99,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
    description: "Café espresso con leche espumosa."
  },

  {
    id: 2,
    name: "Latte",
    price: 5.49,
    image:
      "https://images.unsplash.com/photo-1521305916504-4a1121188589?w=800",
    description: "Suave mezcla de espresso y leche."
  },

  {
    id: 3,
    name: "Mocha",
    price: 6.20,
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
    description: "Chocolate premium con café intenso."
  },

  {
    id: 4,
    name: "Espresso",
    price: 3.50,
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800",
    description: "El clásico café italiano."
  }
]
