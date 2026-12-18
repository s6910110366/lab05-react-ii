import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="border-b border-gray-200 bg-white">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <Link to='/' className="text-lg font-bold text-indigo-600">
                    ร้านอุปกรณ์คอมพิวเตอร์หรูหราหมาเห่า
                </Link>
                <ul className="flex gap-4 text-sm font-medium">
                    <li>
                        <Link to='/' className="hover:text-indigo-600">หน้าแรก</Link>
                    </li>
                    <li>
                        <Link to='/manage' className="hover:text-indigo-600">จัดการสินค้า</Link>
                    </li>
                </ul>"
            </nav>
        </header>
    )
}