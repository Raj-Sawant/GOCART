'use client'
import { useState } from 'react'
import { ArrowLeft, X, RotateCcw, RefreshCw, ChevronDown, Clock } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { addRequest } from '@/lib/features/supportRequest/supportRequestSlice'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

const WINDOW = 7
const REASONS = [
    'Item arrived damaged or defective',
    'Wrong item delivered',
    'Item does not match description',
    'Size or compatibility issue',
    'Quality concern',
    'Changed my mind',
]

function ReturnExchangeForm() {
    const dispatch     = useDispatch()
    const router       = useRouter()
    const searchParams = useSearchParams()

    const orderId   = searchParams.get('orderId')
    const productId = searchParams.get('productId')

    const orders   = useSelector(s => s.order.list)
    const order    = orders.find(o => o.id === orderId)
    const orderItem= order?.orderItems?.find(i => i.product.id === productId)

    const [type, setType]         = useState('REFUND')
    const [reason, setReason]     = useState(REASONS[0])
    const [comments, setComments] = useState('')

    if (!order || !orderItem) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-[var(--text-2)]">
                <p className="text-lg font-semibold">Order not found.</p>
                <button onClick={() => router.back()} type="button"
                    className="text-sm text-[var(--brand)] hover:underline">Go back</button>
            </div>
        )
    }

    const days     = Math.floor((Date.now() - new Date(order.updatedAt ?? order.createdAt).getTime()) / 86400000)
    const inWindow = days <= WINDOW
    const daysLeft = WINDOW - days

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!inWindow) return toast.error('This order is outside the 7-day return window.')
        dispatch(addRequest({
            id:          `req_${Date.now()}`,
            orderId:     order.id,
            productId:   orderItem.product.id,
            productName: orderItem.product.name,
            type, reason,
            comments:    comments.trim(),
            status:      'REQUESTED',
            createdAt:   new Date().toISOString(),
        }))
        toast.success(`${type === 'REFUND' ? 'Refund' : 'Exchange'} request raised. The seller will respond within 2 business days.`)
        router.push('/orders')
    }

    return (
        <div className="min-h-screen bg-[var(--bg)]" style={{ animation: 'fadeIn 0.18s var(--out) both' }}>

            {/* Sticky header */}
            <div className="sticky top-0 z-10 bg-[var(--surface)] border-b border-[var(--border)] px-4 sm:px-8 py-4 flex items-center gap-4">
                <button onClick={() => router.back()} type="button" aria-label="Go back"
                    className="text-[var(--text-2)] hover:text-[var(--text)] p-1.5 rounded-full hover:bg-[var(--surface-2)] transition-colors -ml-1">
                    <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <div className="min-w-0 flex-1">
                    <h1 className="text-base font-bold text-[var(--text)]">Return or Exchange</h1>
                    <p className="text-xs text-[var(--text-3)] truncate">{orderItem.product.name}</p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-2xl mx-auto px-4 sm:px-8 py-8 pb-32">
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                    {/* Window status */}
                    <div className={`flex items-center gap-3 px-5 py-4 rounded-[var(--r-lg)] font-medium text-sm
                        ${inWindow ? 'bg-[var(--brand-lt)] text-[var(--brand)]' : 'bg-[var(--red-lt)] text-[var(--red)]'}`}>
                        <Clock size={18} aria-hidden="true" className="shrink-0" />
                        {inWindow
                            ? `${daysLeft} day${daysLeft !== 1 ? 's' : ''} remaining in your 7-day return window`
                            : `Return window closed ${Math.abs(daysLeft)} day${Math.abs(daysLeft) !== 1 ? 's' : ''} ago`}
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
                                    <Icon size={22} aria-hidden="true" className={type === v ? 'text-[var(--brand)]' : 'text-[var(--text-3)]'} />
                                    <div>
                                        <p className={`text-base font-bold ${type === v ? 'text-[var(--brand)]' : 'text-[var(--text)]'}`}>{label}</p>
                                        <p className="text-sm text-[var(--text-3)] mt-0.5">{desc}</p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    {/* Reason */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="re-reason" className="text-[11px] font-semibold text-[var(--text-3)] uppercase tracking-widest">Reason</label>
                        <div className="relative">
                            <select id="re-reason" value={reason} onChange={e => setReason(e.target.value)}
                                className="w-full appearance-none bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-md)] px-4 py-3.5 pr-10 text-sm text-[var(--text)] outline-none focus:border-[var(--brand)] transition-colors">
                                {REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                            <ChevronDown size={16} aria-hidden="true" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-3)] pointer-events-none" />
                        </div>
                    </div>

                    {/* Comments */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="re-comments" className="text-[11px] font-semibold text-[var(--text-3)] uppercase tracking-widest">
                            Comments <span className="normal-case font-normal">(optional)</span>
                        </label>
                        <textarea id="re-comments" rows={5} value={comments} onChange={e => setComments(e.target.value)}
                            placeholder="Describe the issue so the seller can respond quickly."
                            className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-md)] px-4 py-3.5 text-sm text-[var(--text)] placeholder-[var(--text-3)] outline-none focus:border-[var(--brand)] transition-colors resize-none" />
                    </div>

                </form>
            </div>

            {/* Fixed submit bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-[var(--surface)] border-t border-[var(--border)] px-4 sm:px-8 py-4">
                <div className="max-w-2xl mx-auto">
                    <button type="button" onClick={handleSubmit} disabled={!inWindow}
                        className="gc-btn w-full py-4 rounded-[var(--r-md)] text-sm font-bold text-white
                            bg-[var(--text)] hover:bg-[var(--brand)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                        Submit {type === 'REFUND' ? 'refund' : 'exchange'} request
                    </button>
                </div>
            </div>
        </div>
    )
}

export default function ReturnExchangePage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="size-8 rounded-full border-2 border-[var(--brand)] border-t-transparent animate-spin" /></div>}>
            <ReturnExchangeForm />
        </Suspense>
    )
}
