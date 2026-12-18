import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { api } from "../api";
import ProductCard from "../components/ProductCard";
import type { Product } from "../types/product";
import { readJson, writeJson } from "../utils/storage";

interface Filters {
    search: string
    category: string
}

const FILTERS_KEY = 'home-filters'
const FAVORITES_KEY = 'favorites'
const DEFAULT_FILTERS: Filters = { search: '', category: 'all' }

const controlClass = 'rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500'


export default function HomePage() {
    const [data, setData] = useState<Product[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [filters, setFilters] = useState<Filters>(() => 
        readJson(sessionStorage, FILTERS_KEY, DEFAULT_FILTERS),
    )
    const [favorites, setFavorites] = useState<number[]>(() =>
        readJson<number[]>(localStorage, FAVORITES_KEY, []),
    )

    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await api.get<Product[]>('/products')
                setData(res.data)
            } catch (err) {
              if (isAxiosError(err) && !err.response) {
                setError('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาตรวจสอบbackend')
              } else {
                setError('โหลดข้อมูลสินค้าไม่สำเร็จ กรุณาลองใหม่อีกครั้ง')
              }
            } finally {
                setIsLoading(false)
            }
        }
        fetchProducts()
    }, [])

    useEffect(() => {
        writeJson(sessionStorage, FILTERS_KEY, filters)
    }, [filters])

    useEffect(() => {
        writeJson(localStorage, FAVORITES_KEY, favorites)
    }, [favorites])

    function toggleFavorite(id: number) {
        setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    }

    if (isLoading) return <p className="text-gray-500">กำลังโหลดข้อมูล...</p>
    if (error) return <p className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p>

    const categoryNames = [
        ...new Set(data.map((p) => p.category?.name).filter((n): n is string => Boolean(n))),
    ]

    const keyword = filters.search.trim().toLowerCase()
    const visible = data.filter(
        (p) =>
            p.name.toLowerCase().includes(keyword) &&
        (filters.category === 'all' || p.category?.name === filters.category),
    )

    return (
        <section>
            <h1 className="mb-4 text-2xl font-bold">สินค้าทั้งหมด</h1>

            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                <input
                    type="search"
                    value={filters.search}
                    onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                    placeholder="ค้นหาชื่อสินค้า"
                    className={`flex-1 ${controlClass}`}
                />
                <select
                    value={filters.category}
                    onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}
                    className={controlClass}
                >
                    <option value="all">ทุกหมวดหมู่</option>
                    {categoryNames.map((name) => (
                        <option key={name} value={name}>
                            {name}
                        </option>
                    ))}
                </select>
            </div>

            {visible.length === 0 && (
                <p className="text-gray-500">
                    {data.length === 0 ? 'ยังไม่มีสินค้า' : 'ไม่พบสินค้าที่ตรงกับการค้นหา'}
                </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols2 lg-grid-cols-3 xl:grid-cols-4">
                {visible.map((product) => (
                    <ProductCard 
                        key={product.id}
                        product={product}
                        isFavorite={favorites.includes(product.id)}
                        onToggleFavorite={toggleFavorite}
                    />
                ))}
            </div>
        </section>
    )
}   