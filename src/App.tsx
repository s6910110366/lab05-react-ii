import Navbar from './components/Navbar'
import StatCard from './components/StatCard'
import ProductCard from './components/ProductCard'
import { products } from './data/product'

const LOW_STOCK_THRESHOLD = 5


function App() {
  const totalProducts = products.length
  const lowStockCount = products.filter(
    (p) => p.stock > 0 && p.stock < LOW_STOCK_THRESHOLD,
  ).length

  const categoryCount = new Set(products.map((p) => p.category)).size

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <section aria-label="สถิติร้านค้า" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard title="จำนวนสินค้าทั้งหมด" value={totalProducts} color="indigo" />
          <StatCard title="สินค้าใกล้หมด" value={lowStockCount} color="amber" />
          <StatCard title="หมวดหมู่ทั้งหมด" value={categoryCount} color="emerald" />
        </section>

        <section aria-label="สกิติร้านค้า" className="grid grid-cols-1 gap-4 sm:grid-cols3">
          <h2 className="mb-4 text-2xl font-bold text-slate-800">สินค้าทั้งหมด</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App