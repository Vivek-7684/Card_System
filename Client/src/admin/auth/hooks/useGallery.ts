import { useState, useEffect, useCallback } from 'react'
import { getGalleryItems, uploadSingleFile, updateGalleryItem, deleteGalleryItem, type GalleryItem,
} from '../../../services/admin/adminGalleryService'


export type FileStatus = 'pending' | 'uploading' | 'done' | 'error'

export interface FileEntry {
    id: string           // unique key
    file: File
    status: FileStatus
    progress: number     
}

interface UseGalleryReturn {
    items: GalleryItem[]
    loading: boolean
    submitting: boolean
    error: string | null
    page: number
    total: number
    totalPages: number
    fileEntries: FileEntry[]
    setFileEntries: React.Dispatch<React.SetStateAction<FileEntry[]>>
    setPage: (page: number) => void
    uploadAll: () => Promise<boolean>
    update: (id: number, file: File) => Promise<boolean>
    remove: (id: number) => Promise<boolean>
}

const useGallery = (): UseGalleryReturn => {
    const [items, setItems]           = useState<GalleryItem[]>([]) // gallery media list

    const [loading, setLoading]       = useState(false) 
    const [submitting, setSubmitting] = useState(false)
    const [error, setError]           = useState<string | null>(null)
    const [page, setPage]             = useState(1) // page number
    const [total, setTotal]           = useState(0) // total media in DB
    const [totalPages, setTotalPages] = useState(1) // total pages made
    const [fileEntries, setFileEntries] = useState<FileEntry[]>([])

    // Fetch 

    const fetchItems = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const res = await getGalleryItems(page)
            setItems(res.items)
            setTotal(res.total)
            setTotalPages(res.totalPages)
        } catch {
            setError('Failed to load gallery.')
        } finally {
            setLoading(false)
        }
    }, [page])

    useEffect(() => { fetchItems() }, [fetchItems])


    const uploadAll = async (): Promise<boolean> => {
        if (fileEntries.length === 0) return false
        setSubmitting(true)

        let allOk = true

        for (const entry of fileEntries) {
            // Mark as uploading
            setFileEntries((prev) =>
                prev.map((e) =>
                    e.id === entry.id ? { ...e, status: 'uploading', progress: 0 } : e
                )
            )

            try {
                await uploadSingleFile(entry.file, (percent) => {
                    setFileEntries((prev) =>
                        prev.map((e) =>
                            e.id === entry.id ? { ...e, progress: percent } : e
                        )
                    )
                })

                // Mark done
                setFileEntries((prev) =>
                    prev.map((e) =>
                        e.id === entry.id ? { ...e, status: 'done', progress: 100 } : e
                    )
                )
            } catch {
                allOk = false
                setFileEntries((prev) =>
                    prev.map((e) =>
                        e.id === entry.id ? { ...e, status: 'error' } : e
                    )
                )
            }
        }

        await fetchItems()
        setSubmitting(false)
        return allOk
    }

    // ── Update 

    const update = async (id: number, file: File): Promise<boolean> => {
        setSubmitting(true)
        try {
            await updateGalleryItem(id, file)
            await fetchItems()
            return true
        } catch {
            return false
        } finally {
            setSubmitting(false)
        }
    }

    // ── Delete 

    const remove = async (id: number): Promise<boolean> => {
        setSubmitting(true)
        try {
            await deleteGalleryItem(id)
            setItems((prev) => prev.filter((item) => item.galleries_Id !== id))
            setTotal((prev) => prev - 1)
            return true
        } catch {
            return false
        } finally {
            setSubmitting(false)
        }
    }

    return {
        items, loading, submitting, error,
        page, total, totalPages, setPage,
        fileEntries, setFileEntries,
        uploadAll, update, remove,
    }
}

export default useGallery