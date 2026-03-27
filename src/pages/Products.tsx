import { useState } from "react"

type Props = {
  products: any[]
  addProduct: (p: any) => void
  updateQuantity: (id: number, amount: number) => void
  deleteProduct: (id: number) => void
}

export default function Products({
  products,
  addProduct,
  updateQuantity,
  deleteProduct
}: Props) {
  const [name, setName] = useState("")
  const [price, setPrice] = useState(0)
  const [quantity, setQuantity] = useState(0)

  const handleAdd = () => {
    addProduct({
      id: Date.now(),
      name,
      price,
      quantity
    })
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Products</h1>

      {/* form */}
      <div className="flex gap-2 my-4">
        <input
          placeholder="name"
          className="border p-1"
          onChange={e => setName(e.target.value)}
        />
        <input
          type="number"
          className="border p-1"
          onChange={e => setPrice(Number(e.target.value))}
        />
        <input
          type="number"
          className="border p-1"
          onChange={e => setQuantity(Number(e.target.value))}
        />
        <button className="bg-blue-500 text-white px-2" onClick={handleAdd}>
          เพิ่ม
        </button>
      </div>

      {/* list */}
      {products.map(p => (
        <div
          key={p.id}
          className={`p-2 border my-2 ${
            p.quantity === 0 ? "bg-red-100 text-red-500" : ""
          }`}
        >
          <p>{p.name}</p>
          <p>ราคา: {p.price}</p>
          <p>จำนวน: {p.quantity}</p>

          <div className="flex gap-2 mt-2">
            <button
              className="bg-green-500 text-white px-2"
              onClick={() => updateQuantity(p.id, 1)}
            >
              +
            </button>

            <button
              className="bg-yellow-500 text-white px-2"
              onClick={() => updateQuantity(p.id, -1)}
            >
              -
            </button>

            <button
              className="bg-red-500 text-white px-2"
              onClick={() => deleteProduct(p.id)}
            >
              ลบ
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}