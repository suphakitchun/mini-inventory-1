import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"
import { useInventory } from "./hooks/useInventory"

function App() {
  const inventory = useInventory()

  return (
    <BrowserRouter>
      <nav className="p-4 bg-gray-200 flex gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard {...inventory} />} />
        <Route path="/products" element={<Products {...inventory} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App