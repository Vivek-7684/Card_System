import { useState, useRef } from 'react'
import type { ChangeEvent } from 'react'
import { Plus, CloudUpload, Trash2, Pencil, X, Image } from 'lucide-react'
import useGallery from '../../auth/hooks/useGallery'
import type { GalleryItem } from '../../../services/admin/adminGalleryService'
import type { FileEntry } from '../../auth/hooks/useGallery'
import Modal from '../../components/Modal'
import AlertDialog from '../../components/AlertDialog'
import Notify, { useNotify } from '../../components/Notify'
import Pagination from '../../components/Pagination'
import { isVideo } from '../../../utils/isVideo'

const BASE_URL = import.meta.env.VITE_BASE_URL as string

// ── Upload Form

const UploadForm = ({
    fileEntries,
    setFileEntries,
    onSubmit,
    submitting,
}: {
    fileEntries: FileEntry[]
    setFileEntries: React.Dispatch<React.SetStateAction<FileEntry[]>>
    onSubmit: () => Promise<void>
    submitting: boolean
}) => {
    const [dragging, setDragging] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const addFiles = (selected: FileList | null) => {
        if (!selected) return
        const newEntries: FileEntry[] = Array.from(selected).map((file) => ({
            id: `${file.name}-${Date.now()}-${Math.random()}`,
            file,
            status: 'pending',
            progress: 0,
        }))
        setFileEntries((prev) => [...prev, ...newEntries])
    }

    const removeEntry = (id: string) => {
        setFileEntries((prev) => prev.filter((e) => e.id !== id))
    }

    return (
        <div className="flex flex-col gap-4">

            {/* Drop zone */}
            <div>
                <p className="text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: "Figtree" }}>Upload Image</p>
                <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files) }}
                    className={`border rounded-xl py-8 sm:py-10 flex flex-col items-center gap-3 transition-colors ${dragging ? 'border-indigo-400 bg-indigo-50' : 'border-gray-200 bg-white'
                        }`}
                >
                    <CloudUpload size={40} className="text-gray-300" />
                    <p className="text-[18px] text-gray-500 text-center font-semibold px-4" style={{ fontFamily: "Figtree" }}>Select your file or drag and drop.Maximum Upload Size upto 15 MB.</p>
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        style={{ fontFamily: "Figtree" }}
                        className="px-6 py-2.5 bg-gradient-to-b from-[#8E5EEE] to-[#3794E6] hover:bg-indigo-600 text-white text-sm font-semibold rounded-lg transition-colors"
                    >
                        Browse File
                    </button>
                    <input
                        ref={inputRef}
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => addFiles(e.target.files)}
                    />
                </div>
            </div>

            {/* File list */}
            {fileEntries.length > 0 && (
                <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-0.5">
                    {fileEntries.map((entry) => (
                        <div key={entry.id} className="border border-gray-200 rounded-xl px-4 py-3 bg-white">
                            <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-sm text-gray-700 truncate">{entry.file.name}</span>
                                {entry.status === 'pending' && (
                                    <button
                                        onClick={() => removeEntry(entry.id)}
                                        disabled={submitting}
                                        className="text-gray-400 hover:text-red-500 transition-colors shrink-0 disabled:opacity-40"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                                {(entry.status === 'uploading' || entry.status === 'done') && (
                                    <X size={16} className="text-gray-400 shrink-0" />
                                )}
                                {entry.status === 'error' && (
                                    <span className="text-xs text-red-500 shrink-0">Failed</span>
                                )}
                            </div>
                            {(entry.status === 'uploading' || entry.status === 'done') && (
                                <div className="mt-1">
                                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-300 ${entry.status === 'done' ? 'bg-green-500' : 'bg-indigo-400'
                                                }`}
                                            style={{ width: `${entry.progress}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-gray-400 text-right mt-1">
                                        {entry.status === 'done'
                                            ? 'Uploaded 100% of 100%'
                                            : `Uploaded ${entry.progress}% of 100%`}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <button
                onClick={onSubmit}
                disabled={submitting || fileEntries.length === 0}
                className="w-full py-3 bg-gradient-to-b from-[#8E5EEE] to-[#3794E6] hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors"
            >
                {submitting ? 'Uploading...' : 'Submit'}
            </button>
        </div>
    )
}

// ── Edit Form ─────────────────────────────────────────────────────────────────

const EditForm = ({
    item,
    onSubmit,
    submitting,
}: {
    item: GalleryItem
    onSubmit: (file: File) => Promise<void>
    submitting: boolean
}) => {
    const [file, setFile] = useState<File | null>(null)
    const [dragging, setDragging] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const currentUrl = item.media_url.startsWith('http') ? item.media_url : `${BASE_URL}${item.media_url}`
    const currentName = item.media_url.split('/').pop() ?? '—'

    const pickFile = (selected: FileList | null) => {
        if (!selected || selected.length === 0) return
        setFile(selected[0])
    }

    return (
        <div className="flex flex-col gap-4">
            <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Current File</p>
                <div className="w-full h-32 sm:h-36 rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                    {isVideo(item.media_url) ? (
                        <video src={currentUrl} className="w-full h-full object-cover" muted controls />
                    ) : (
                        <img src={currentUrl} alt={currentName} className="w-full h-full object-cover" />
                    )}
                </div>
                <p className="text-xs text-gray-400 mt-1 truncate">{currentName}</p>
            </div>

            <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Replace With</p>
                <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => { e.preventDefault(); setDragging(false); pickFile(e.dataTransfer.files) }}
                    onClick={() => inputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl py-6 flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${dragging ? 'border-indigo-400 bg-indigo-50' :
                        file ? 'border-green-400 bg-green-50' :
                            'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'
                        }`}
                >
                    <CloudUpload size={28} className={file ? 'text-green-500' : 'text-gray-400'} />
                    {file
                        ? <p className="text-sm text-green-700 font-medium truncate max-w-[200px]">{file.name}</p>
                        : <p className="text-sm text-gray-500">Click or drop new file here</p>
                    }
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => pickFile(e.target.files)}
                    />
                </div>
            </div>

            <button
                onClick={() => file && onSubmit(file)}
                disabled={submitting || !file}
                className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors"
            >
                {submitting ? 'Saving...' : 'Save Changes'}
            </button>
        </div>
    )
}

// ── Skeleton

const SkeletonRow = () => (
    <tr>
        {[40, 80, 160, 100, 100].map((w, j) => (
            <td key={j} className="px-5 py-4">
                <div className="h-4 bg-gray-100 rounded-lg animate-pulse" style={{ width: w }} />
            </td>
        ))}
    </tr>
)

const SkeletonCard = () => (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 flex gap-3 animate-pulse">
        <div className="w-20 h-16 rounded-xl bg-gray-100 shrink-0" />
        <div className="flex-1 flex flex-col gap-2 pt-1">
            <div className="h-4 bg-gray-100 rounded-lg w-32" />
            <div className="h-3 bg-gray-100 rounded-lg w-24" />
        </div>
    </div>
)

// ── Main Component ────────────────────────────────────────────────────────────

const Gallery = () => {
    const {
        items, loading, submitting, error,
        page, total, totalPages, setPage,
        fileEntries, setFileEntries,
        uploadAll, update, remove,
    } = useGallery()

    const [uploadOpen, setUploadOpen] = useState(false)
    const [editItem, setEditItem] = useState<GalleryItem | null>(null)
    const [deleteItem, setDeleteItem] = useState<GalleryItem | null>(null)
    const { notify, showNotify, closeNotify } = useNotify()

    // ── Handlers ──────────────────────────────────────────────────────────────

    const handleOpenUpload = () => {
        setFileEntries([])
        setUploadOpen(true)
    }

    const handleUpload = async () => {
        const ok = await uploadAll()
        if (ok) {
            setTimeout(() => { setUploadOpen(false); setFileEntries([]) }, 600)
            showNotify('success', 'Files uploaded successfully!')
        } else {
            showNotify('error', 'Some files failed to upload.')
        }
    }

    const handleUpdate = async (file: File) => {
        if (!editItem) return
        const ok = await update(editItem.galleries_Id, file)
        setEditItem(null)
        ok ? showNotify('success', 'File updated successfully!') : showNotify('error', 'Update failed. Please try again.')
    }

    const handleDelete = async () => {
        if (!deleteItem) return
        const ok = await remove(deleteItem.galleries_Id)
        setDeleteItem(null)
        ok ? showNotify('success', 'Deleted successfully!') : showNotify('error', 'Delete failed. Please try again.')
    }

    const getFullUrl = (url: string) =>
        url.startsWith('http') ? url : `${BASE_URL}${url}`

    const formatSno = (index: number) =>
        String((page - 1) * 10 + index + 1).padStart(2, '0')

    const formatDate = (d: string) =>
        new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

    return (
        <div className="flex flex-col gap-5">

            {/* ── Header ── */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                    <h1 className="text-[30px] sm:text-2xl font-bold text-gray-900 tracking-tight" style={{ fontFamily: "Cormorant Garamond" }}>Gallery</h1>
                    {!loading && (
                        <p className="text-sm text-gray-400 mt-0.5">
                            {total} {total === 1 ? 'item' : 'items'} total
                        </p>
                    )}
                </div>
                <button
                    onClick={handleOpenUpload}
                    className="flex items-center gap-2 px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all shadow-sm hover:shadow-md hover:shadow-indigo-200 whitespace-nowrap"
                    style={{ fontFamily: "Figtree" }}
                >
                    <Plus size={15} /> Add Gallery
                </button>
            </div>

            {/* ── Error ── */}
            {error && (
                <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* ── Desktop Table ── */}
            <div className="hidden md:block bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-[#dde8f8] border-b border-blue-100">
                            {['S.no', 'Media', 'File', 'Uploaded', 'Action'].map((h, i) => (
                                <th
                                    key={h}
                                    style={{ fontFamily: "Cormorant Garamond" }}
                                    className={`px-5 py-4 text-[20px] font-bold text-gray-600 tracking-wider whitespace-nowrap ${i === 4 ? 'text-right' : 'text-left'}`}
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {loading && Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}

                        {!loading && items.length === 0 && (
                            <tr>
                                <td colSpan={5} className="py-20 text-center">
                                    <EmptyState />
                                </td>
                            </tr>
                        )}

                        {!loading && items.map((item, i) => {
                            const fullUrl = getFullUrl(item.media_url)
                            const fileName = item.media_url.split('/').pop() ?? '—'

                            return (
                                <tr key={item.galleries_Id} className="hover:bg-gray-50/70 transition-colors group">

                                    <td className="px-5 py-4">
                                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-bold">
                                            {formatSno(i)}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="w-20 h-14 rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                                            {isVideo(item.media_url) ? (
                                                <video src={fullUrl} className="w-full h-full object-cover" muted preload="metadata" />
                                            ) : (
                                                <img src={fullUrl} alt={fileName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                            )}
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-gray-600 max-w-[200px]">
                                        <span className="truncate block text-sm" title={fileName}>{fileName}</span>
                                    </td>

                                    <td className="px-5 py-4 whitespace-nowrap text-gray-500 text-sm">
                                        {formatDate(item.created_At)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <ActionButtons
                                                onEdit={() => setEditItem(item)}
                                                onDelete={() => setDeleteItem(item)}
                                            />
                                        </div>
                                    </td>

                                </tr>
                            )
                        })}
                    </tbody>
                </table>

                {!loading && items.length > 0 && (
                    <TableFooter page={page} total={total} totalPages={totalPages} loading={loading} setPage={setPage} />
                )}
            </div>

            {/* ── Mobile Cards (< md) ── */}
            <div className="flex flex-col gap-3 md:hidden">

                {loading && Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}

                {!loading && items.length === 0 && (
                    <div className="bg-white border border-gray-200 rounded-2xl py-16 flex items-center justify-center">
                        <EmptyState />
                    </div>
                )}

                {!loading && items.map((item, i) => {
                    const fullUrl = getFullUrl(item.media_url)
                    const fileName = item.media_url.split('/').pop() ?? '—'

                    return (
                        <div key={item.galleries_Id} className="bg-white border border-gray-200 rounded-2xl p-4 flex gap-3 shadow-sm">

                            {/* Thumbnail */}
                            <div className="w-20 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
                                {isVideo(item.media_url) ? (
                                    <video src={fullUrl} className="w-full h-full object-cover" muted preload="metadata" />
                                ) : (
                                    <img src={fullUrl} alt={fileName} className="w-full h-full object-cover" />
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-indigo-50 text-indigo-600 text-[10px] font-bold shrink-0">
                                        {formatSno(i)}
                                    </span>
                                    <span className="text-xs text-gray-600 truncate font-medium" title={fileName}>
                                        {fileName}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-400">{formatDate(item.created_At)}</p>
                                <div className="flex items-center gap-2">
                                    <ActionButtons
                                        onEdit={() => setEditItem(item)}
                                        onDelete={() => setDeleteItem(item)}
                                    />
                                </div>
                            </div>

                        </div>
                    )
                })}

                {!loading && items.length > 0 && (
                    <TableFooter page={page} total={total} totalPages={totalPages} loading={loading} setPage={setPage} />
                )}
            </div>

            {/* ── Upload Modal ── */}
            <Modal open={uploadOpen} title="Add Gallery" onClose={() => !submitting && setUploadOpen(false)}>
                <UploadForm
                    fileEntries={fileEntries}
                    setFileEntries={setFileEntries}
                    onSubmit={handleUpload}
                    submitting={submitting}
                />
            </Modal>

            {/* ── Edit Modal ── */}
            <Modal open={!!editItem} title="Edit Media" onClose={() => !submitting && setEditItem(null)}>
                {editItem && (
                    <EditForm item={editItem} onSubmit={handleUpdate} submitting={submitting} />
                )}
            </Modal>

            {/* ── Delete Confirm ── */}
            <AlertDialog
                open={!!deleteItem}
                title="Delete Gallery"
                description="Are you sure you want to delete this file? This cannot be undone."
                confirmLabel="Delete"
                variant="danger"
                loading={submitting}
                onConfirm={handleDelete}
                onCancel={() => setDeleteItem(null)}
            />

            {/* ── Toast ── */}
            <Notify open={notify.open} type={notify.type} message={notify.message} onClose={closeNotify} />

        </div>
    )
}

export default Gallery


// ── Sub-components ────────────────────────────────────────────────────────────

const EmptyState = () => (
    <div className="flex flex-col items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
            <Image size={24} className="text-gray-300" />
        </div>
        <p className="text-sm font-medium text-gray-400">No media yet</p>
        <p className="text-xs text-gray-300">Click "Add Media" to upload files</p>
    </div>
)

const ActionButtons = ({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) => (
    <>
        <button
            onClick={onEdit}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-semibold rounded-lg transition-all"
        >
            <Pencil size={11} /> Edit
        </button>
        <button
            onClick={onDelete}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-red-50 text-red-500 text-xs font-semibold rounded-lg border border-red-200 hover:border-red-300 transition-all"
        >
            <Trash2 size={11} /> Delete
        </button>
    </>
)

const TableFooter = ({
    page, total, totalPages, loading, setPage,
}: {
    page: number; total: number; totalPages: number; loading: boolean; setPage: (p: number) => void
}) => (
    <div className="px-4 sm:px-5 py-4 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-gray-400 text-center sm:text-left">
            Total: <span className="font-semibold text-gray-600">{total}</span> items
        </p>
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} loading={loading} />
    </div>
)