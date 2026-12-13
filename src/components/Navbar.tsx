const menuItems = ['หน้าแรก', 'สินค้า', 'โปรโมชั่น', 'ติดต่อเรา']

function Navbar() {
    return (
        <header className="bg-slate-900 text-white shadow-md">
            <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <a href="#" className="text-xl font-bold tracking-tight">
                    PC<span className="text-indigo-400">Store</span>
                </a>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    {menuItems.map((item) => (
                        <li key={item}>
                            <a
                              href="#"
                              className="rounded px-1 text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}

export default Navbar