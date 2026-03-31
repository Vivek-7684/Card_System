import { adminAPI } from '../api'

export interface GalleryItem {
    galleries_Id: number
    media_url: string
    created_At: string
    updated_At: string
}

interface ApiResponse {
    rows: GalleryItem[]
    page: number
    limit: number
    TotalGalleries: number
    hasMore: boolean
}

export interface GalleryResult {
    items: GalleryItem[]
    total: number
    totalPages: number
}

const PAGE_LIMIT = 10

// GET /gallery?page=1
export const getGalleryItems = async (page: number): Promise<GalleryResult> => {
    const res = await adminAPI.get<ApiResponse>('/gallery', {
        params: { page },
    })
    const rows  = Array.isArray(res.data?.rows) ? res.data.rows : []
    const total = res.data?.TotalGalleries ?? 0
    return {
        items: rows,
        total,
        totalPages: Math.ceil(total / PAGE_LIMIT) || 1,
    }
}

// POST /gallery/add — ONE file at a time (backend uses .single('media'))
export const uploadSingleFile = async (
    file: File,
    onProgress: (percent: number) => void
): Promise<void> => {
    const formData = new FormData()
    formData.append('media', file)

    await adminAPI.post('/gallery/add', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (event) => {
            if (event.total) {
                const percent = Math.round((event.loaded * 100) / event.total)
                onProgress(percent)
            }
        },
    })
}

// PATCH /gallery/:id
export const updateGalleryItem = async (
    id: number,
    file: File
): Promise<void> => {
    const formData = new FormData()
    formData.append('media', file)

    await adminAPI.patch(`/gallery/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    })
}

// DELETE /gallery/:id
export const deleteGalleryItem = async (id: number): Promise<void> => {
    await adminAPI.delete(`/gallery/${id}`)
}