import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { isAxiosError } from "axios";
import { api } from "../api";
import type { Product } from "../types/product";

export default function ProductDetailPage() {
    const { id } = useParams()
    const [data, setData] = useState<Product | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function fetchProducts() {
            setIsLoading(true)
            setError(null)
            try {
                const res= await api.get<Product>(`/products/${id}`)
                setData(res.data)
            } catch(err) {
              if (isAxiosError(err) && err.response?.status === 404) {
                    setError('ไม่พบสินค้านี้')
                } else if (isAxiosError(err) && !err.response) {
                    setError('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาตรวจสอบ backend')
                } else {
                    setError('โหลดสินค้าไม่สำเร็จ')
                }
            } finally {
                setIsLoading(false)
            }
        }
        fetchProducts()
    }, [id])

    if (isLoading) return <p className="text-gray-500">กำลังโหลดข้อมูล...</p>

    if(error || !data) {
        return (
            <div>
                <p className="rounded-lg bg-red-50 p-4 text-red-700">{error ?? 'ไม่พบสินค้านี้'}</p>
                <Link to='/' className="mt-4 inline-block text-indigo-600 hover:underline">
                    กลับหน้าแรก
                </Link>
            </div>
        )
    }

    const inStock = data.stock > 0

    return (
        <article className="max-w-xl rouned-xl border border-gray-200 bg-white p-66 shadow-sm">
            <Link to='/' className="text-sm text-indigo-600 hover:underline">
                กลับหน้าแรก
            </Link>
            <h1 className="mt-3 text-2xl font-bold">{data.name}</h1>
            <p className="mt-1 text-gray-500">{data.category?.name ?? 'ไม่ระบุหมวดหมู่'}</p>
            <p className="mt-4 text-3xl font-bold">{Number(data.price).toLocaleString('th-TH')}</p>
            <p className="mt-2 text-sm text-gray-600">คงเหลือ {data.stock} ชิ้น</p>
            <span
                className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {inStock ? 'พร้อมขาย' : 'สินค้าหมด'}    
                </span>
        </article>
    )
}

