import type { Product } from '../types/product'

export interface ProductCardProps {
    product: Product
}

function ProductCard({ product }: ProductCardProps) {
    const inStock = product.stock > 0

    return (
        <article className="flex flex-col justify-between rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
            <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
                    {product.category}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-800">{product.name}</h3>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-xl font-bold text-slate-900">
                ฿{product.price.toLocaleString()}
              </p>
              {inStock ? (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                    พร้อมขาย 
                </span>
              ) : (
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                    สินค้าหมด
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={!inStock}
              className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
                เพิ่มลงตะกร้า
            </button>
        </article>
    )
}

export default ProductCard