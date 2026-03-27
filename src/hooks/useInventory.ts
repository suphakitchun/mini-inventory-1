import { useState } from "react"
import type { Product } from "../types"

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>([])

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product])
  }

  const updateQuantity = (id: number, amount: number) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, quantity: Math.max(0, p.quantity + amount) }
          : p
      )
    )
  }

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct
  }
}