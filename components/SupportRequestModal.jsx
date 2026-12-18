'use client'
import { useState } from "react"
import { X, RotateCcw, RefreshCw, ChevronDown, Clock } from "lucide-react"
import { toast } from "react-hot-toast"
import { useDispatch } from "react-redux"
import { addRequest } from "@/lib/features/supportRequest/supportRequestSlice"

const WINDOW = 7

const REASONS = [
    'Item arrived damaged or defective',
    'Wrong item delivered',
    'Item does not match description',
    'Size or compatibility issue',
    'Quality concern',
    'Changed my mind',
]

export default function SupportRequestModal({ order, item, setShowRequestModal }) {
    const dispatch = useDispatch()
    const [type, setType]       = useState('REFUND')
    const [reason, setReason]   = useState(REASONS[0])
    const [comments, setComments] = useState('')

    const days = Math.floor((Date.now() - new Date(order.updatedAt ?? order.createdAt).getTime()) / 86400000)
    const inWindow = days <= WINDOW
    const daysLeft = WINDOW - days

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!inWindow) {
            return toast.error('This order is outside the 7-day return window.')
        }
        dispatch(addRequest({
            id:          `req_${Date.now()}`,
            orderId:     order.id,
            productId:   item.product.id,
            productName: item.product.name,
            type,
            reason,
            comments:    comments.trim(),
            status:      'REQUESTED',
            createdAt:   new Date().toISOString(),
        }))
        setShowRequestModal(null)
        toast.success(`${type === 'REFUND' ? 'Refund' : 'Exchange'} request raised. The seller will respond within 2 business days.`)
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="srm-title"
            onKeyDown={e => e.key === 'Escape' && setShowRequestModal(null)}
            onClick={() => setShowRequestModal(null)}
            className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm"
            style={{ animation: 'fadeIn 0.18s var(--out) both' }}
        >
            {/* Sheet — slides up from bottom on mobile, centred on desktop */}
            <div
                className="bg-[var(--surface)] w-full sm:max-w-md
                    rounded-t-[var(--r-xl)] sm:rounded-[var(--r-xl)]
                    shadow-2xl
                    max-h-[92dvh] overflow-y-auto overscroll-contain
                    mx-0 sm:mx-4"
                style={{ animation: 'fadeUp 0.22s var(--out) both' }}
                onClick={e => e.stopPropagation()}
            >
                {/* Drag handle — mobile only */}
                <div className="flex justify-center pt-3 pb-1 sm:hidden" aria-hidden="true">
                    <div className="w-10 h-1 rounded-full bg-[var(--border)]" />
                </div>

                {/* Header */}
                <div className="flex items-start justify-between px-5 pt-4 sm:pt-6 pb-4 border-b border-[var(--border)]">
                    <div className="min-w-0 pr-4">
                        <h2 id="srm-title" className="text-base font-semibold text-[var(--text)]">Return or Exchange</h2>
                        <p className="text-xs text-[var(--text-3)] mt-0.5 truncate max-w-[260px]">{item.product.name}</p>
                    </div>
                    <button onClick={() => setShowRequestModal(null)} type="button" aria-label="Close"
                        className="shrink-0 text-[var(--text-3)] hover:text-[var(--text)] transition-colors p-1.5 rounded-full hover:bg-[var(--surface-2)]">
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="px-5 py-5 flex flex-col gap-5 pb-safe">

                    {/* Return window status pill */}
                    <div className={`flex items-center gap-2.5 px-4 py-3 rounded-[var(--r-md)] text-sm font-medium
                        ${inWindow
                            ? 'bg-[var(--brand-lt)] text-[var(--brand)]'
                            : 'bg-[var(--red-lt)] text-[var(--red)]'}`}
                    >
                        <Clock size={15} aria-hidden="true" className="shrink-0" />
                        <span>
                            {inWindow
                                ? `${daysLeft} day${daysLeft !== 1 ? 's' : ''} left in your return window`
                                : `Return window closed ${Math.abs(daysLeft)} day${Math.abs(daysLeft) !== 1 ? 's' : ''} ago`}
                        </span>
                    </div>

                    {/* Type cards */}
                    <fieldset>
                        <legend className="text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-widest mb-3">
                            What would you like to do?
                        </legend>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { v: 'REFUND',   label: 'Refund',   Icon: RotateCcw, desc: 'Return item, get money back' },
                                { v: 'EXCHANGE', label: 'Exchange', Icon: RefreshCw, desc: 'Swap for a different item' },
                            ].map(({ v, label, Icon, desc }) => (
                                <label key={v}
                                    className={`flex flex-col gap-2 p-4 rounded-[var(--r-md)] border-2 cursor-pointer transition-all duration-150 select-none
                                        ${type === v
                                            ? 'border-[var(--brand)] bg-[var(--brand-lt)]'
                                            : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text-3)] active:scale-[0.98]'}`}
                                >
                                    <input type="radio" name="type" value={v} checked={type === v} onChange={() => setType(v)} className="sr-only" />
                                    <Icon size={18} aria-hidden="true"
                                        className={type === v ? 'text-[var(--brand)]' : 'text-[var(--text-3)]'} />
                                    <span className={`text-sm font-semibold leading-none ${type === v ? 'text-[var(--brand)]' : 'text-[var(--text)]'}`}>
                                        {label}
                                    </span>
                                    <span className="text-[11px] text-[var(--text-3)] leading-tight">{desc}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    {/* Reason select */}
                    <label htmlFor="srm-reason" className="flex flex-col gap-1.5">
                        <span className="text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-widest">
                            Reason
                        </span>
                        <div className="relative">
                            <select
                                id="srm-reason"
                                value={reason}
                                onChange={e => setReason(e.target.value)}
                                className="w-full appearance-none bg-[var(--surface-2)] border border-[var(--border)]
                                    rounded-[var(--r-md)] px-4 py-3 pr-9 text-sm text-[var(--text)]
                                    outline-none focus:border-[var(--brand)] transition-colors"
                            >
                                {REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                            <ChevronDown size={14} aria-hidden="true"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-3)] pointer-events-none" />
                        </div>
                    </label>

                    {/* Comments */}
                    <label htmlFor="srm-comments" className="flex flex-col gap-1.5">
                        <span className="text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-widest">
                            Comments <span className="normal-case font-normal text-[var(--text-3)]">(optional)</span>
                        </span>
                        <textarea
                            id="srm-comments"
                            rows={3}
                            value={comments}
                            onChange={e => setComments(e.target.value)}
                            placeholder="Describe the issue so the seller can respond quickly."
                            className="bg-[var(--surface-2)] border border-[var(--border)]
                                rounded-[var(--r-md)] px-4 py-3 text-sm text-[var(--text)]
                                placeholder-[var(--text-3)] outline-none focus:border-[var(--brand)]
                                transition-colors resize-none"
                        />
                    </label>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={!inWindow}
                        className="gc-btn w-full py-3.5 rounded-[var(--r-md)] text-sm font-semibold text-white
                            bg-[var(--text)] hover:bg-[var(--brand)]
                            disabled:opacity-40 disabled:cursor-not-allowed
                            transition-colors duration-150"
                    >
                        Submit request
                    </button>

                    {/* Safe-area spacer on iPhone home-indicator */}
                    <div className="sm:hidden h-safe-bottom" aria-hidden="true" />
                </form>
            </div>
        </div>
    )
}
