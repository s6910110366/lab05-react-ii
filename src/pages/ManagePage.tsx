import { isAxiosError } from "axios";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { readJson, writeJson } from "../utils/storage";

interface CategoryOption {
    categoryId: number
    categoryName: string
}

interface FormState {
    name: string
    price: string
    stock: string
    categoryId: string
}

const EMPTY_FORM: FormState = { name: '', price: '', stock: '', categoryId: '' }
const DRAFT_KEY = 'manage-draft'

const inputClass =
    'w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500'

export default function ManagePage() {
    const navigate = useNavigate()
    const [form, setForm] = useState<FormState>(() => readJson(sessionStorage, DRAFT_KEY, EMPTY_FORM))
    const [categories, setCategories] = useState<CategoryOption[]>([])
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        api
            .get<CategoryOption[]>('/categories/summary')
            .then((res) => setCategories(res.data))
            .catch(() => setError('โหลดรายการหมวดหมู่ไม่สำเร็จ'))
    }, [])

    useEffect(() => {
        writeJson(sessionStorage, DRAFT_KEY, form)
    }, [form])

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value}))
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsSubmitting(true)
        setError(null)
        try {
            await api.post('/products', {
                name: form.name.trim(),
                price: Number(form.price),
                stock: Number(form.stock),
                category_id: Number(form.categoryId),
            })
            sessionStorage.removeItem(DRAFT_KEY)
            navigate('/')
        } catch(err) {
            if (isAxiosError(err) && err.response?.status === 400) {
                const message = err.response.data?.message
                setError(Array.isArray(message) ? message.join(', '): String(message ?? 'ข้อมูลไม่ถูกต้อง'))
            } else {
                setError('บันทึกสินค้าไม่สำเร็จ ตรวจสอบว่าbackendเปิดอยู่')
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className="max-w-lg">
            <h1 className="mb-4 text-2xl font-bold">เพิ่มสินค้าใหมห่</h1>
            <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <label className="block">
                    <span className="mb-1 block text-sm font-medium">ชื่อสินค้า</span>
                    <input name="name" value={form.name} onChange={handleChange} required className={inputClass} />
                </label>

                <label className="Block">
                    <span className="mb-1 block text-sm font-medium">ราคา (บาท)</span>
                    <input
                        name="price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.price}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    />
                </label>

                <label className="Block">
                    <span className="mb-1 block text-sm font-medium">จำนวนสต็อก</span>
                    <input
                        name="stock"
                        type="number"
                        min="0"
                        step="1"
                        value={form.stock}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    />
                </label>

                <label className="block">
                    <span className="mb-1 block text-sm font-medium">หมวดหมู่</span>
                    <select
                        name='categoryId'
                        value={form.categoryId}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    >
                        <option value=''>-- เลือกหมวดหมู่ --</option>
                        {categories.map((c) => (
                            <option key={c.categoryId} value={c.categoryId}>
                                {c.categoryName}
                            </option>
                        ))}
                    </select>
                </label>

                {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                    {isSubmitting ? 'กำลังบันทึก...' : 'บันทึก'}
                </button>

            </form>
        </section>
    )
}