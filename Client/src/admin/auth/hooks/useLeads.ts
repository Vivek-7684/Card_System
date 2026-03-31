import { useState, useEffect, useCallback } from 'react'
import { getBookedCustomers } from '../../../services/admin/adminLeadsService'
import type { Lead } from '../../../services/admin/adminLeadsService'

const PAGE_LIMIT = 7

interface UseLeadsReturn {
    leads: Lead[]
    loading: boolean
    error: string | null
    page: number
    total: number
    totalPages: number
    setPage: (page: number) => void
}

const useLeads = (): UseLeadsReturn => {
    const [leads,      setLeads]      = useState<Lead[]>([])
    const [loading,    setLoading]    = useState(false)
    const [error,      setError]      = useState<string | null>(null)
    const [page,       setPage]       = useState(1)
    const [total,      setTotal]      = useState(0)
    const [totalPages, setTotalPages] = useState(1)

    const fetchLeads = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            // Pass current page + limit of 7 to the service
            const res = await getBookedCustomers(PAGE_LIMIT)
            setLeads(Array.isArray(res.leads) ? res.leads : [])
            setTotal(res.total ?? 0)
            setTotalPages(res.totalPages ?? 1)
        } catch {
            setError('Failed to load booked seats.')
            setLeads([])
        } finally {
            setLoading(false)
        }
    }, [page])

    useEffect(() => {
        fetchLeads()
    }, [fetchLeads])

    return { leads, loading, error, page, total, totalPages, setPage }
}

export default useLeads