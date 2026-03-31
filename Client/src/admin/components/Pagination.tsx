import { ArrowLeft, ArrowRight } from 'lucide-react'

interface PaginationProps {
    page:         number
    totalPages:   number
    onPageChange: (page: number) => void
    loading?:     boolean
    color?:       string
}

const getPaginationRange = (current: number, total: number): (number | '...')[] => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

    const range: (number | '...')[] = [1]
    if (current > 3) range.push('...')

    const start = Math.max(2, current - 1)
    const end   = Math.min(total - 1, current + 1)
    for (let i = start; i <= end; i++) range.push(i)

    if (current < total - 2) range.push('...')
    range.push(total)
    return range
}

const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `${r}, ${g}, ${b}`
}

const Pagination = ({
    page,
    totalPages,
    onPageChange,
    loading = false,
    color = '#0004ff',
}: PaginationProps) => {
    if (totalPages <= 1) return null

    const range   = getPaginationRange(page, totalPages)
    const lightBg = `rgba(${hexToRgb(color)}, 0.12)`

    return (
        <div className="flex items-center justify-center gap-1.5">

            <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1 || loading}
                style={{ backgroundColor: color }}
                className="w-9 h-9 bg-gradient-to-b from-[#8E5EEE] to-[#3794E6] flex items-center justify-center rounded-lg text-white disabled:opacity-40 disabled:cursor-not-allowed transition-opacity hover:opacity-80"
            >
                <ArrowLeft size={16} />
            </button>

            {range.map((item, i) =>
                item === '...' ? (
                    <span
                        key={`ellipsis-${i}`}
                        className="w-9 h-9 flex items-center justify-center text-gray-400 text-sm select-none"
                    >
                        •••
                    </span>
                ) : (
                    <button
                        key={item}
                        onClick={() => onPageChange(item as number)}
                        disabled={loading}
                        style={
                            page === item
                                ? { backgroundColor: color, color: '#fff' }
                                : { backgroundColor: lightBg, color: color }
                        }
                        className="w-9 h-9 bg-gradient-to-b from-[#8E5EEE] to-[#3794E6] flex items-center justify-center rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 disabled:cursor-not-allowed"
                    >
                        {item}
                    </button>
                )
            )}

            <button
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages || loading}
                style={{ backgroundColor: color }}
                className="w-9 h-9 bg-gradient-to-b from-[#8E5EEE] to-[#3794E6] flex items-center justify-center rounded-lg text-white disabled:opacity-40 disabled:cursor-not-allowed transition-opacity hover:opacity-80"
            >
                <ArrowRight size={16} />
            </button>

        </div>
    )
}

export default Pagination