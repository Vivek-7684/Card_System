import { useEffect } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
    open: boolean
    title: string
    onClose: () => void
    children: React.ReactNode
    maxWidth?: string
}

const Modal = ({
    open,
    title,
    onClose,
    children,
    maxWidth = 'max-w-lg',
}: ModalProps) => {

    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
        if (open) document.addEventListener('keydown', handler)
        return () => document.removeEventListener('keydown', handler)
    }, [open, onClose])

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [open])

    if (!open) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Panel */}
            <div className={`relative z-10 w-full ${maxWidth} mx-4 bg-white rounded-2xl shadow-2xl`}>

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h2 className="text-[28px] font-medium text-gray-900" style={{ fontFamily: "DM Sans" }}>{title}</h2>
                    <button
                        onClick={onClose}
                        style={{fontFamily:"Figtree"}}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Body */}
                <div className="px-6 py-5">
                    {children}
                </div>

            </div>
        </div>
    )
}

export default Modal