import { adminAPI } from '../api'

export interface Lead {
    booking_id: number
    username: string
    email: string
    phone: string
    reason: string
    dated: string | null
    booking_time: string | null
}

export interface LeadsResult {
    leads: Lead[]
    total: number
    totalPages: number
}

const PAGE_LIMIT = 7

export const getBookedCustomers = async (page: number): Promise<LeadsResult> => {
    const res = await adminAPI.get('/booking/customers', { params: { page } })

    console.log('[Leads API] raw response:', res.data)

    const rawData = res.data?.data
    const total = res.data?.total ?? 0

    const leads: Lead[] = Array.isArray(rawData) ? rawData : []

    return {
        leads,
        total,
        totalPages: Math.ceil(total / PAGE_LIMIT) || 1,
    }
}