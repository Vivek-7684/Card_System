import { useNavigate } from 'react-router-dom'
import { PenLine, Images, Users, ArrowUpRight } from 'lucide-react'
import useDashboard from '../hooks/useDashboard'


const CARDS = [
    {
        label: 'Blogs',
        key: 'blogs' as const,
        icon: <PenLine size={22} />,
        to: '/admin/blog',
    },
    {
        label: 'Gallery',
        key: 'gallery' as const,
        icon: <Images size={22} />,
        to: '/admin/media',
    },
    {
        label: 'Leads',
        key: 'leads' as const,
        icon: <Users size={22} />,
        to: '/admin/leads',
    },
]


interface StatCardProps {
    label: string
    icon: React.ReactNode
    count: number
    loading: boolean
    to: string
}

const StatCard = ({ label, icon, count, loading, to }: StatCardProps) => {
    const navigate = useNavigate()

    const handleNavigate = () => {
        navigate(to)
    }

    return (
        // Card: light-blue background, rounded corners, fixed width & padding
        <div className="bg-[#DBEAFE] rounded-2xl p-5 flex flex-col gap-6 w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] min-w-[200px]">

            <div className="flex items-center justify-between">
                <span className="text-[25px] font-semibold text-gray-900" style={{ fontFamily: "Cormorant Garamond" }}>
                    {label}
                </span>

                <div className="w-10 h-10 bg-[#1E293B] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    {icon}
                </div>
            </div>

            <div className="flex items-center justify-between">
                {loading ? (
                    <div className="h-9 w-12 bg-blue-200 animate-pulse rounded-md" />
                ) : (
                    <span className="text-[36px] font-bold text-gray-900 leading-none">
                        {String(count).padStart(2, '0')}
                    </span>
                )}

                <button
                    onClick={handleNavigate}
                    aria-label={`Go to ${label}`}
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors
                       hover:bg-blue-200 cursor-pointer text-gray-700 hover:text-gray-900`}
                >
                    <ArrowUpRight size={25} strokeWidth={2.2} />
                </button>
            </div>
        </div>
    )
}

const Dashboard = () => {
    const { stats, loading, error } = useDashboard()

    return (
        <div>
            {/* Page heading */}
            <h1 className="text-3xl font-bold text-gray-900 mb-8" style={{ fontFamily: "Cormorant Garamond" }}>Dashboard</h1>

            {/* Error banner */}
            {error && (
                <div className="mb-6 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                    {error}
                </div>
            )}

            {/* Stat cards — wrapping flex row */}
            <div className="flex flex-wrap gap-6">
                {CARDS.map((card) => (
                    <StatCard
                        key={card.key}
                        label={card.label}
                        icon={card.icon}
                        count={stats[card.key]}
                        loading={loading}
                        to={card.to}
                    />
                ))}
            </div>
        </div>
    )
}

export default Dashboard