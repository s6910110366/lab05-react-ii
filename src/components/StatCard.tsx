export interface StatCardProps {
    title: string
    value: number
    color: 'indigo' | 'amber' | 'emerald'
}

const colorStyles: Record<StatCardProps['color'], string> = {
    indigo: 'border-indigo-500 text-indigo-600',
    amber: 'border-amber-500 text-amber-600',
    emerald: 'border-emerald-500 text-emerald-600',
}

function StatCard({ title, value, color }: StatCardProps) {
    return (
        <div
          className={`rounded-xl border-l-4 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${colorStyles[color]}`}
        >
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="mt-1 text-3xl font-bold">{value}</p>
        </div>
    )
}

export default StatCard