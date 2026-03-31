import Pagination from './Pagination'

export interface Column<T> {
    key: keyof T
    label: string
    render?: (row: T) => React.ReactNode
}

interface AdminTableProps<T> {
    columns: Column<T>[]
    data: T[]
    loading?: boolean
    error?: string | null
    page: number
    totalPages: number
    onPageChange: (page: number) => void
    emptyMessage?: string
}

function AdminTable<T>({
    columns,
    data,
    loading = false,
    error = null,
    page,
    totalPages,
    onPageChange,
    emptyMessage = 'No records found.',
}: AdminTableProps<T>) {

    const safeColumns = Array.isArray(columns) ? columns : []
    const safeData = Array.isArray(data) ? data : []

    // ── Skeleton rows for loading state ──
    const SkeletonRows = () => (
        <>
            {Array.from({ length: 7 }).map((_, i) => (
                <tr key={i}>
                    {safeColumns.map((col) => (
                        <td key={String(col.key)} className="px-5 py-4">
                            <div className="h-4 bg-gray-100 rounded animate-pulse w-3/4"  />
                        </td>
                    ))}
                </tr>
            ))}
        </>
    )

    // ── Mobile skeleton cards ──
    const SkeletonCards = () => (
        <>
            {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
                    {safeColumns.map((col) => (
                        <div key={String(col.key)} className="flex justify-between gap-4">
                            <div className="h-3.5 bg-gray-100 rounded animate-pulse w-1/4" />
                            <div className="h-3.5 bg-gray-100 rounded animate-pulse w-1/2" />
                        </div>
                    ))}
                </div>
            ))}
        </>
    )

    return (
        <div className="space-y-4">

            {/* Error message */}
            {error && (
                <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                    {error}
                </p>
            )}

            {/* 
                DESKTOP TABLE  (md and above)
             */}
            <div className="hidden md:block border border-gray-200 rounded-xl overflow-hidden">
                <table className="w-full text-sm">

                    {/* Head */}
                    <thead>
                        <tr className="bg-[#dde8f8]">
                            {safeColumns.map((col) => (
                                <th
                                    key={String(col.key)}
                                    style={{ fontFamily: "Cormorant Garamond" }}
                                    className="text-left text-[#202C4B] text-[20px] px-5 py-4 font-semibold whitespace-nowrap"
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    {/* Body */}
                    <tbody className="bg-white divide-y divide-gray-100 font-medium">
                        {loading ? (
                            <SkeletonRows />
                        ) : safeData.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={safeColumns.length || 1}
                                    className="px-6 py-12 text-center text-gray-400"
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            safeData.map((row, i) => (
                                <tr key={i} className="hover:bg-gray-50 transition-colors">
                                    {safeColumns.map((col) => (
                                        <td key={String(col.key)} className="px-5 py-4 text-gray-600">
                                            {col.render
                                                ? col.render(row)
                                                : String(row[col.key] ?? '—')
                                            }
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                {/* Pagination */}
                {!loading && safeData.length > 0 && (
                    <div className="px-6 py-4 border-t border-gray-100 bg-white">
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            onPageChange={onPageChange}
                            loading={loading}
                        />
                    </div>
                )}
            </div>


            {/* 
                MOBILE CARD LIST  (below md)
                Each row becomes a stacked card
             */}
            <div className="md:hidden space-y-3">
                {loading ? (
                    <SkeletonCards />
                ) : safeData.length === 0 ? (
                    <div className="text-center text-gray-400 py-12 bg-white rounded-xl border border-gray-200">
                        {emptyMessage}
                    </div>
                ) : (
                    safeData.map((row, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-xl border border-gray-200 p-4 space-y-2.5 shadow-sm"
                        >
                            {safeColumns.map((col) => (
                                <div
                                    key={String(col.key)}
                                    className="flex items-start justify-between gap-4"
                                >
                                    {/* Column label */}
                                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide shrink-0 pt-0.5 w-20">
                                        {col.label}
                                    </span>

                                    {/* Cell value */}
                                    <span className="text-sm text-gray-700 text-right min-w-0">
                                        {col.render
                                            ? col.render(row)
                                            : String(row[col.key] ?? '—')
                                        }
                                    </span>
                                </div>
                            ))}
                        </div>
                    ))
                )}

                {/* Mobile Pagination */}
                {!loading && safeData.length > 0 && (
                    <div className="pt-2">
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            onPageChange={onPageChange}
                            loading={loading}
                        />
                    </div>
                )}
            </div>

        </div>
    )
}

export default AdminTable   