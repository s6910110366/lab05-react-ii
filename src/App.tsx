import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ManagePage from "./pages/ManagePage";
import ProductDetailPage from "./pages/ProductDetailPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/products/:id' element={<ProductDetailPage />} />
          <Route path='/manage' element={<ManagePage />} />
          <Route path='*' element={<p>ไม่พบหน้านี้</p>} />
        </Routes>
      </main>
    </div>
  )
}