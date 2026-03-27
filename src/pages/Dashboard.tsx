type Props = {
  products: any[]
}

export default function Dashboard({ products }: Props) {
  const total = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  )

  const outOfStock = products.filter(p => p.quantity === 0).length

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Dashboard</h1>

      <p>จำนวนสินค้า: {products.length}</p>
      <p>มูลค่ารวม: {total}</p>
      <p>สินค้าหมด: {outOfStock}</p>
    </div>
  )
}