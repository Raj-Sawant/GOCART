'use client'
import { useState } from "react"
import { XIcon, LockIcon } from "lucide-react"
import { toast } from "react-hot-toast"

const StripeCheckoutModal = ({ amount, currency = '₹', onSuccess, onClose }) => {

    const [processing, setProcessing] = useState(false)
    const [card, setCard] = useState({ number: '', expiry: '', cvc: '', email: '' })

    const handleChange = (e) => {
        setCard({ ...card, [e.target.name]: e.target.value })
    }

    const handleCardNumber = (e) => {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 16)
        setCard({ ...card, number: digits.replace(/(.{4})/g, '$1 ').trim() })
    }

    const handleExpiry = (e) => {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 4)
        setCard({ ...card, expiry: digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits })
    }

    const handlePay = async (e) => {
        e.preventDefault()

        if (card.number.replace(/\s/g, '').length !== 16) {
            return toast.error('Enter a full 16-digit test card number')
        }
        if (card.expiry.length < 5 || card.cvc.length < 3) {
            return toast.error('Enter a future expiry date (MM/YY) and any 3-digit CVC')
        }

        setProcessing(true)

        // Simulated Stripe PaymentIntent confirmation.
        // 4242 4242 4242 4242 succeeds, 4000 0000 0000 0002 is always declined.
        await new Promise((resolve) => setTimeout(resolve, 1800))
        setProcessing(false)

        if (card.number.replace(/\s/g, '') === '4000000000000002') {
            return toast.error('Payment declined by the bank (Stripe test card). Try 4242 4242 4242 4242.')
        }

        toast.success('Payment successful — order confirmed!')
        onSuccess()
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Stripe checkout"
            onKeyDown={(e) => !processing && e.key === 'Escape' && onClose()}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-xs px-6"
        >
            <form onSubmit={handlePay} className="bg-white w-full max-w-sm rounded-xl shadow-lg p-8 relative flex flex-col gap-4 text-slate-700">
                <button onClick={onClose} type="button" aria-label="Close payment dialog" className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <XIcon size={20} aria-hidden="true" />
                </button>

                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-slate-800">GoCart Checkout</h2>
                    <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-full flex items-center gap-1">
                        <LockIcon aria-hidden="true" size={12} /> Stripe test mode
                    </span>
                </div>
                <p className="text-sm text-slate-500">Pay <span className="font-semibold text-slate-700">{currency}{amount.toLocaleString('en-IN')}</span> to complete your order.</p>

                <label htmlFor="stripe-email" className="flex flex-col gap-1 text-sm">
                    Email
                    <input id="stripe-email" name="email" onChange={handleChange} value={card.email} type="email" placeholder="you@example.com" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-indigo-200" />
                </label>
                <label htmlFor="stripe-card" className="flex flex-col gap-1 text-sm">
                    Card number
                    <input id="stripe-card" name="number" onChange={handleCardNumber} value={card.number} inputMode="numeric" placeholder="4242 4242 4242 4242" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-indigo-200" />
                </label>
                <div className="flex gap-4">
                    <label htmlFor="stripe-expiry" className="flex flex-col gap-1 text-sm flex-1">
                        Expiry
                        <input id="stripe-expiry" name="expiry" onChange={handleExpiry} value={card.expiry} inputMode="numeric" placeholder="MM/YY" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-indigo-200" />
                    </label>
                    <label htmlFor="stripe-cvc" className="flex flex-col gap-1 text-sm flex-1">
                        CVC
                        <input id="stripe-cvc" name="cvc" onChange={handleChange} value={card.cvc} inputMode="numeric" maxLength={4} placeholder="123" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-indigo-200" />
                    </label>
                </div>

                <button type="submit" disabled={processing} className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 transition text-white text-sm font-medium py-2.5 rounded-md mt-1">
                    {processing ? 'Processing payment…' : `Pay ${currency}${amount.toLocaleString('en-IN')}`}
                </button>
                <p className="text-xs text-slate-400 text-center">Test cards: 4242 4242 4242 4242 succeeds · 4000 0000 0000 0002 is declined.</p>
            </form>
        </div>
    )
}

export default StripeCheckoutModal
