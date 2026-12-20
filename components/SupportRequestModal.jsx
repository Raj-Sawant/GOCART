'use client'
import { useState } from "react"
import { X, RotateCcw, RefreshCw, ChevronDown, Clock, ArrowLeft } from "lucide-react"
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
    const [type, setType]         = useState('REFUND')
    const [reason, setReason]     = useState(REASONS[0])
    const [comments, setComments] = useState('')

    const days     = Math.floor((Date.now() - new Date(order.updatedAt ?? order.createdAt).getTime()) / 86400000)
    const inWindow = days <= WINDOW
    const daysLeft = WINDOW - days

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!inWindow) return toast.error('This order is outside the 7-day return window.')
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
        /* Full-screen overlay — the form IS the page */
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="srm-title"
            onKeyDown={e => e.key === 'Escape' && setShowRequestModal(null)}
            className="fixed inset-0 z-[200] bg-[var(--bg)] overflow-y-auto"
            style={{ animation: 'fadeIn 0.18s var(--out) both' }}
        >
            {/* Sticky top bar */}
            <div className="sticky top-0 z-10 bg-[var(--surface)] border-b border-[var(--border)] px-4 sm:px-6 py-4 flex items-center gap-4">
                <button
                    onClick={() => setShowRequestModal(null)}
                    type="button"
                    aria-label="Go back"
                    className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors p-1.5 rounded-full hover:bg-[var(--surface-2)] -ml-1.5"
                >
                    <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <div className="min-w-0">
                    <h2 id="srm-title" className="text-base font-bold text-[var(--text)]">Return or Exchange</h2>
                    <p className="text-xs text-[var(--text-3)] truncate max-w-xs">{item.product.name}</p>
                </div>
                <button
                    onClick={() => setShowRequestModal(null)}
                    type="button"
                    aria-label="Close"
                    className="ml-auto text-[var(--text-3)] hover:text-[var(--text)] transition-colors p-1.5 rounded-full hover:bg-[var(--surface-2)]"
                >
                    <X size={18} aria-hidden="true" />
                </button>
            </div>

            {/* Content — centred column, comfortable max-width */}
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 pb-24">

                <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                    {/* Return window status */}
                    <div className={`flex items-center gap-3 px-5 py-4 rounded-[var(--r-lg)] text-sm font-medium
                        ${inWindow ? 'bg-[var(--brand-lt)] text-[var(--brand)]' : 'bg-[var(--red-lt)] text-[var(--red)]'}`}>
                        <Clock size={18} aria-hidden="true" className="shrink-0" />
                        <span>
                            {inWindow
                                ? `${daysLeft} day${daysLeft !== 1 ? 's' : ''} remaining in your 7-day return window`
                                : `Return window closed ${Math.abs(daysLeft)} day${Math.abs(daysLeft) !== 1 ? 's' : ''} ago — requests are no longer accepted`}
                        </span>
                    </div>

                    {/* Type cards */}
                    <fieldset>
                        <legend className="text-[11px] font-semibold text-[var(--text-3)] uppercase tracking-widest mb-4">
                            What would you like to do?
                        </legend>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { v: 'REFUND',   label: 'Refund',   Icon: RotateCcw, desc: 'Return item, get money back' },
                                { v: 'EXCHANGE', label: 'Exchange', Icon: RefreshCw, desc: 'Swap for a different item' },
                            ].map(({ v, label, Icon, desc }) => (
                                <label key={v}
                                    className={`flex flex-col gap-3 p-5 rounded-[var(--r-lg)] border-2 cursor-pointer
                                        transition-all duration-150 select-none active:scale-[0.98]
                                        ${type === v
                                            ? 'border-[var(--brand)] bg-[var(--brand-lt)]'
                                            : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text-3)]'}`}
                                >
                                    <input type="radio" name="type" value={v} checked={type === v} onChange={() => setType(v)} className="sr-only" />
                                    <Icon size={22} aria-hidden="true"
                                        className={type === v ? 'text-[var(--brand)]' : 'text-[var(--text-3)]'} />
                                    <div>
                                        <p className={`text-base font-bold ${type === v ? 'text-[var(--brand)]' : 'text-[var(--text)]'}`}>
                                            {label}
                                        </p>
                                        <p className="text-sm text-[var(--text-3)] mt-0.5">{desc}</p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    {/* Reason */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="srm-reason" className="text-[11px] font-semibold text-[var(--text-3)] uppercase tracking-widest">
                            Reason
                        </label>
                        <div className="relative">
                            <select
                                id="srm-reason"
                                value={reason}
                                onChange={e => setReason(e.target.value)}
                                className="w-full appearance-none bg-[var(--surface)] border border-[var(--border)]
                                    rounded-[var(--r-md)] px-4 py-3.5 pr-10 text-sm text-[var(--text)]
                                    outline-none focus:border-[var(--brand)] transition-colors"
                            >
                                {REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                            <ChevronDown size={16} aria-hidden="true"
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-3)] pointer-events-none" />
                        </div>
                    </div>

                    {/* Comments */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="srm-comments" className="text-[11px] font-semibold text-[var(--text-3)] uppercase tracking-widest">
                            Comments
                            <span className="ml-1 normal-case font-normal text-[var(--text-3)]">(optional)</span>
                        </label>
                        <textarea
                            id="srm-comments"
                            rows={5}
                            value={comments}
                            onChange={e => setComments(e.target.value)}
                            placeholder="Describe the issue so the seller can respond quickly."
                            className="bg-[var(--surface)] border border-[var(--border)]
                                rounded-[var(--r-md)] px-4 py-3.5 text-sm text-[var(--text)]
                                placeholder-[var(--text-3)] outline-none focus:border-[var(--brand)]
                                transition-colors resize-none"
                        />
                    </div>

                    {/* Submit — fixed to bottom so it's always reachable */}
                    <div className="fixed bottom-0 left-0 right-0 bg-[var(--surface)] border-t border-[var(--border)] px-4 sm:px-6 py-4">
                        <div className="max-w-2xl mx-auto">
                            <button
                                type="submit"
                                disabled={!inWindow}
                                className="gc-btn w-full py-4 rounded-[var(--r-md)] text-sm font-bold text-white
                                    bg-[var(--text)] hover:bg-[var(--brand)]
                                    disabled:opacity-40 disabled:cursor-not-allowed
                                    transition-colors duration-150"
                            >
                                Submit {type === 'REFUND' ? 'refund' : 'exchange'} request
                            </button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    )
}
