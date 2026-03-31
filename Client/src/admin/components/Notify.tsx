import { useState, useCallback, useEffect } from 'react'
import { CheckCircle, XCircle, X } from 'lucide-react'

// ── Types ─────────────────────────────────────────────────────────────────────

type NotifyType = 'success' | 'error'

interface NotifyState {
    open: boolean
    type: NotifyType
    message: string
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export const useNotify = () => {
    const [notify, setNotify] = useState<NotifyState>({
        open: false,
        type: 'success',
        message: '',
    })

    const showNotify = useCallback((type: NotifyType, message: string) => {
        setNotify({ open: true, type, message })
    }, [])

    const closeNotify = useCallback(() => {
        setNotify((prev) => ({ ...prev, open: false }))
    }, [])

    return { notify, showNotify, closeNotify }
}

// ── Component ─────────────────────────────────────────────────────────────────

interface NotifyProps {
    open: boolean
    type: NotifyType
    message: string
    onClose: () => void
    duration?: number
}

const Notify = ({ open, type, message, onClose, duration = 3000 }: NotifyProps) => {

    useEffect(() => {
        if (!open) return
        const timer = setTimeout(onClose, duration)
        return () => clearTimeout(timer)
    }, [open, duration, onClose])

    if (!open) return null

    const isSuccess = type === 'success'

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border min-w-[260px] max-w-sm ${
                isSuccess
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
            }`}>
                {isSuccess
                    ? <CheckCircle size={20} className="text-green-500 shrink-0" />
                    : <XCircle    size={20} className="text-red-500 shrink-0"   />
                }

                <p className={`text-sm font-medium flex-1 ${
                    isSuccess ? 'text-green-800' : 'text-red-800'
                }`}>
                    {message}
                </p>

                <button
                    onClick={onClose}
                    className={`w-5 h-5 flex items-center justify-center rounded transition-colors shrink-0 ${
                        isSuccess
                            ? 'text-green-400 hover:text-green-700'
                            : 'text-red-400   hover:text-red-700'
                    }`}
                >
                    <X size={14} />
                </button>
            </div>
        </div>
    )
}

export default Notify