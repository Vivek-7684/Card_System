import { AlertTriangle } from 'lucide-react'

interface AlertDialogProps {
    open: boolean
    title: string
    description: string
    confirmLabel?: string
    cancelLabel?: string
    variant?: 'danger' | 'warning'
    loading?: boolean
    onConfirm: () => void
    onCancel: () => void
}

const AlertDialog = ({
    open,
    title,
    description,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    variant = 'danger',
    loading = false,
    onConfirm,
    onCancel,
}: AlertDialogProps) => {
    if (!open) return null

    const confirmCls = variant === 'danger'
        ? 'bg-red-500 hover:bg-red-600 text-white'
        : 'bg-yellow-500 hover:bg-yellow-600 text-white'

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

            <div className="relative z-10 w-full max-w-sm mx-4 bg-white rounded-2xl shadow-2xl p-6">

                <div className="flex items-start gap-4 mb-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        variant === 'danger' ? 'bg-red-100' : 'bg-yellow-100'
                    }`}>
                        <AlertTriangle
                            size={20}
                            className={variant === 'danger' ? 'text-red-500' : 'text-yellow-500'}
                        />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-gray-900">{title}</h3>
                        <p className="text-sm text-gray-500 mt-1">{description}</p>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 mt-6">
                    <button
                        onClick={onCancel}
                        disabled={loading}
                        className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
                    >
                        {cancelLabel}
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className={`px-4 py-2 text-sm font-medium rounded-lg disabled:opacity-40 transition-colors ${confirmCls}`}
                    >
                        {loading ? 'Please wait...' : confirmLabel}
                    </button>
                </div>

            </div>
        </div>
    )
}

export default AlertDialog