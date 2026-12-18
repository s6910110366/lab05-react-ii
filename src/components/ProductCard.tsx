import { Link } from "react-router-dom"
import type { Product } from "../types/product"


interface ProductCardProps {
    product: Product
    isFavorite: boolean
    onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
    const inStock = product.stock > 0

    return (
        <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
                <Link to={`/products/${product.id}`} className="font-semibold hover:text-indigo-600">
                    {product.name}
                </Link>
                <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    aria-pressed={isFavorite}
                    aria-label={isFavorite ? 'เอาออกจากรายการถูกใจ' : 'เพิ่มในรายการถูกใจ'}
                    className="text-xl leading-none"
                >
                    {isFavorite ? '❤️' : '🤍'}
                </button>
            </div>
            <p className="mt-1 text-sm text-gray-500">{product.category?.name ?? 'ไม่ระบุหมวดหมู่'}</p>
            <p className="mt-3 text-lg font-bold">{Number(product.price).toLocaleString('th-TH')}</p>
            <span
                className={`mt-3 inline-block self-start rounded-full px-3 py-1 text-xs font-medium ${inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
            >
                {inStock ? 'พร้อมขาย' : 'สินค้าหมด'}
            </span>
        </div>
    )
}    