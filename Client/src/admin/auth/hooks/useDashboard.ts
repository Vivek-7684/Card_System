import { useState, useEffect } from 'react'
import { getGalleryItems } from '../../service/adminGalleryService'
import { getBookedCustomers } from '../../service/adminLeadsService'
import { adminAPI } from '../../service/api'

export interface DashboardStats {
    blogs: number
    gallery: number
    leads: number
}

interface UseDashboardReturn {
    stats: DashboardStats
    loading: boolean
    error: string | null
}

const useDashboard = (): UseDashboardReturn => {
    const [stats, setStats] = useState<DashboardStats>({ blogs: 0, gallery: 0, leads: 0 })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchAll = async () => {
            setLoading(true)
            setError(null)
            try {
                // show data when all api resolved
                const [blogsRes, galleryRes, leadsRes] = await Promise.allSettled([
                    getGalleryItems(1),
                    getBookedCustomers(1),
                    adminAPI.get('/testimonial'),
                ])

                setStats({
                    blogs: blogsRes.status === 'fulfilled' ? blogsRes.value.total : 0,
                    gallery: galleryRes.status === 'fulfilled' ? galleryRes.value.total : 0,
                    leads: leadsRes.status === 'fulfilled' ? leadsRes.value.total : 0,
                })
            } catch {
                setError('Failed to load dashboard stats.')
            } finally {
                setLoading(false)
            }
        }

        fetchAll()
    }, [])

    return { stats, loading, error }
}

export default useDashboard