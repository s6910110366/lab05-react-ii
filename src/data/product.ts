import type { Product } from '../types/product'

export const products: Product[] = [
    {id: 1, name: 'Mechanical Keyboard RGB', category: 'Peripherals', price: 2490, stock: 1, isActive: true },
    {id: 2, name: 'Wireless Mouse', category: 'Peripherals', price: 590, stock: 3, isActive: true },
    {id: 3, name: 'Gaming Headset 7.1', category: 'Peripherals', price: 1890, stock: 0, isActive: true },
    {id: 4, name: 'NVMe SSD 1TB', category: 'Storage', price: 3290, stock: 2, isActive: true },
    {id: 5, name: 'Portable HDD 2TB', category: 'Storage', price: 2190, stock: 4, isActive: true },
    {id: 6, name: 'MicroSD Card 256GB', category: 'Storage', price: 690, stock: 0, isActive: false },
    {id: 7, name: 'DDR5 RAM 16GB', category: 'Components', price: 2390, stock: 8, isActive: true },
    {id: 8, name: 'Graphic Card RTX 4060', category: 'Components', price: 11990, stock: 2, isActive: true },
    {id: 9, name: 'Power Supply 650W', category: 'Components', price: 1990, stock: 12, isActive: true },
]