export interface Category {
    id: number
    name: string
}

export interface Product {
    id: number
    name: string
    category: Category | null
    price: number | string
    stock: number
}