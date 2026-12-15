'use client'
import { useState } from "react"
import { XIcon } from "lucide-react"
import { toast } from "react-hot-toast"
import { useDispatch } from "react-redux"
import { addRequest } from "@/lib/features/supportRequest/supportRequestSlice"

const RETURN_WINDOW_DAYS = 7

const reasons = [
    'Item arrived damaged or defective',
    'Wrong item delivered',
    'Item does not match the description',
    'Size or compatibility issue',
    'Quality concern',
    'Changed my mind',
]

const SupportRequestModal = ({ order, item, setShowRequestModal }) => {

    const dispatch = useDispatch();

    const [type, setType] = useState('REFUND')
    const [reason, setReason] = useState(reasons[0])
    const [comments, setComments] = useState('')

    const daysSinceDelivery = Math.floor((Date.now() - new Date(order.updatedAt ?? order.createdAt).getTime()) / 86400000)
    const withinWindow = daysSinceDelivery <= RETURN_WINDOW_DAYS

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!withinWindow) {
            return `The 7-day return window closed ${daysSinceDelivery - RETURN_WINDOW_DAYS} day(s) ago`
        }

        dispatch(addRequest({
            id: `req_${Date.now()}`,
            orderId: order.id,
            productId: item.product.id,
            productName: item.product.name,
            type,
            reason,
            comments: comments.trim(),
            status: 'REQUESTED',
            createdAt: new Date().toISOString(),
        }))

        setShowRequestModal(null)
        return `${type === 'REFUND' ? 'Refund' : 'Exchange'} request raised — the seller will respond shortly`
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Raise return, refund or exchange request"
            onKeyDown={(e) => e.key === 'Escape' && setShowRequestModal(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 backdrop-blur-xs px-6"
        >
            <form onSubmit={(e) => toast.promise(handleSubmit(e), { loading: 'Submitting request…' })} className="bg-white w-full max-w-sm rounded-xl shadow-lg p-7 flex flex-col gap-4 text-sm text-slate-700 relative">
                <button onClick={() => setShowRequestModal(null)} type="button" aria-label="Close request dialog" className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <XIcon size={20} aria-hidden="true" />
                </button>

                <div>
                    <h2 className="text-xl font-semibold text-slate-800">Return or exchange</h2>
                    <p className="text-xs text-slate-400 mt-1">{item.product.name}</p>
                </div>

                <fieldset>
                    <legend className="text-slate-400 text-xs mb-2">Request type</legend>
                    <div className="flex gap-2">
                        <label className="flex items-center gap-2 border border-slate-200 rounded-full px-3 py-1.5 cursor-pointer">
                            <input type="radio" name="request-type" value="REFUND" checked={type === 'REFUND'} onChange={() => setType('REFUND')} />
                            Refund
                        </label>
                        <label className="flex items-center gap-2 border border-slate-200 rounded-full px-3 py-1.5 cursor-pointer">
                            <input type="radio" name="request-type" value="EXCHANGE" checked={type === 'EXCHANGE'} onChange={() => setType('EXCHANGE')} />
                            Exchange
                        </label>
                    </div>
                </fieldset>

                <label htmlFor="request-reason" className="flex flex-col gap-1">
                    Reason
                    <select id="request-reason" value={reason} onChange={(e) => setReason(e.target.value)} className="border border-slate-200 rounded p-2 outline-none">
                        {reasons.map((item) => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </select>
                </label>

                <label htmlFor="request-comments" className="flex flex-col gap-1">
                    Comments (optional)
                    <textarea id="request-comments" rows={3} value={comments} onChange={(e) => setComments(e.target.value)} placeholder="Anything the seller should know?" className="border border-slate-200 rounded p-2 outline-none resize-none" />
                </label>

                <button type="submit" className="bg-slate-800 text-white py-2.5 rounded-md hover:bg-slate-900 transition">
                    Submit request
                </button>
                <p className="text-xs text-slate-400 text-center">
                    {withinWindow
                        ? `Within the ${RETURN_WINDOW_DAYS}-day return window (${RETURN_WINDOW_DAYS - daysSinceDelivery} day(s) left)`
                        : 'This order is outside the 7-day return window'}
                </p>
            </form>
        </div>
    )
}

export default SupportRequestModal
