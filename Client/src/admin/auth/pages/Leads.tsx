import AdminTable from '../../components/AdminTable'
import type { Column } from '../../components/AdminTable'
import type { Lead } from '../../../services/admin/adminLeadsService'
import useLeads from '../hooks/useLeads'

// ── Table column definitions ──
const COLUMNS: Column<Lead>[] = [
    {
        key: 'username',
        label: 'Name',
        render: (row) => (
            <span className="font-medium text-gray-800">{row.username}</span>
        ),
    },
    {
        key: 'email',
        label: 'Email',
    },
    {
        key: 'phone',
        label: 'Phone No.',
    },
    {
        key: 'reason',
        label: 'Reason',
        render: (row) => (
            <span className="block max-w-[240px] truncate" title={row.reason}>
                {row.reason}
            </span>
        ),
    },
]

const Leads = () => {
    const { leads, loading, error, page, total, totalPages, setPage } = useLeads()

    return (
        <div>

            {/* Page header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-[32px] sm:text-3xl font-bold text-gray-900"  style={{ fontFamily: "Cormorant Garamond" }}>
                    Booked Seats List
                </h1>

                {/* Total count — hide while loading */}
                {!loading && (
                    <span className="text-sm text-gray-500">
                        Total:{' '}
                        <span className="font-semibold text-gray-700">{total}</span>
                    </span>
                )}
            </div>

            {/* Table — switches to card layout on mobile automatically */}
            <AdminTable<Lead>
                columns={COLUMNS}
                data={leads}
                loading={loading}
                error={error}
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                emptyMessage="No bookings found."
            />

        </div>
    )
}

export default Leads