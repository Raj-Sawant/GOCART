'use client'
import { useState } from "react"
import { XIcon, LockIcon, CheckCircleIcon } from "lucide-react"
import { toast } from "react-hot-toast"

// stage: 'form' → 'processing' → 'success' | 'declined'
const STAGES = { FORM: 'form', PROCESSING: 'processing', SUCCESS: 'success', DECLINED: 'declined' }

const StripeCheckoutModal = ({ amount, currency = '₹', onSuccess, onClose }) => {

    const [stage, setStage] = useState(STAGES.FORM)
    const [card, setCard] = useState({ number: '', expiry: '', cvc: '', email: '' })

    const handleChange = (e) => setCard({ ...card, [e.target.name]: e.target.value })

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
        const rawNumber = card.number.replace(/\s/g, '')
        if (rawNumber.length !== 16) return toast.error('Enter a full 16-digit test card number')
        if (card.expiry.length < 5 || card.cvc.length < 3) return toast.error('Enter expiry (MM/YY) and 3-digit CVC')

        setStage(STAGES.PROCESSING)
        // Simulated PaymentIntent round-trip
        await new Promise((r) => setTimeout(r, 2200))

        if (rawNumber === '4000000000000002') {
            setStage(STAGES.DECLINED)
            return
        }
        setStage(STAGES.SUCCESS)
        setTimeout(() => { onSuccess() }, 1800)
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Stripe checkout"
            onKeyDown={(e) => stage === STAGES.FORM && e.key === 'Escape' && onClose()}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm px-6"
        >
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl overflow-hidden relative">

                {/* Header */}
                <div className="flex items-center justify-between px-7 pt-6 pb-4 border-b border-slate-100">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">Secure checkout</h2>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                            <LockIcon size={11} aria-hidden="true" /> Stripe test mode
                        </p>
                    </div>
                    {stage === STAGES.FORM && (
                        <button onClick={onClose} type="button" aria-label="Close payment dialog" className="text-slate-400 hover:text-slate-600">
                            <XIcon size={20} aria-hidden="true" />
                        </button>
                    )}
                </div>

                {/* Amount */}
                <div className="px-7 py-3 bg-slate-50 text-sm text-slate-500">
                    Total due: <span className="font-bold text-slate-800 text-base">{currency}{amount.toLocaleString('en-IN')}</span>
                </div>

                {/* ——— Form stage ——— */}
                {stage === STAGES.FORM && (
                    <form onSubmit={handlePay} className="px-7 py-5 flex flex-col gap-4 text-sm">
                        <label htmlFor="stripe-email" className="flex flex-col gap-1 text-slate-600">
                            Email receipt to
                            <input id="stripe-email" name="email" onChange={handleChange} value={card.email} type="email" placeholder="you@example.com" required className="border border-slate-200 rounded-lg p-2.5 px-4 outline-none focus:ring-2 focus:ring-indigo-200 transition" />
                        </label>
                        <label htmlFor="stripe-card" className="flex flex-col gap-1 text-slate-600">
                            Card number
                            <input id="stripe-card" name="number" onChange={handleCardNumber} value={card.number} inputMode="numeric" placeholder="4242 4242 4242 4242" required className="border border-slate-200 rounded-lg p-2.5 px-4 outline-none focus:ring-2 focus:ring-indigo-200 font-mono tracking-widest transition" />
                        </label>
                        <div className="flex gap-3">
                            <label htmlFor="stripe-expiry" className="flex flex-col gap-1 text-slate-600 flex-1">
                                Expiry
                                <input id="stripe-expiry" name="expiry" onChange={handleExpiry} value={card.expiry} inputMode="numeric" placeholder="MM/YY" required className="border border-slate-200 rounded-lg p-2.5 px-4 outline-none focus:ring-2 focus:ring-indigo-200 font-mono transition" />
                            </label>
                            <label htmlFor="stripe-cvc" className="flex flex-col gap-1 text-slate-600 flex-1">
                                CVC
                                <input id="stripe-cvc" name="cvc" onChange={handleChange} value={card.cvc} inputMode="numeric" maxLength={4} placeholder="123" required className="border border-slate-200 rounded-lg p-2.5 px-4 outline-none focus:ring-2 focus:ring-indigo-200 font-mono transition" />
                            </label>
                        </div>
                        <button type="submit" className="mt-1 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] transition text-white font-medium py-3 rounded-xl">
                            Pay {currency}{amount.toLocaleString('en-IN')}
                        </button>
                        <p className="text-xs text-slate-400 text-center -mt-1">
                            ✓ 4242 4242 4242 4242 &nbsp;·&nbsp; ✕ 4000 0000 0000 0002 (decline)
                        </p>
                    </form>
                )}

                {/* ——— Processing stage ——— */}
                {stage === STAGES.PROCESSING && (
                    <div className="px-7 py-10 flex flex-col items-center gap-5 text-center" aria-live="polite">
                        {/* Pulsing Stripe-style spinner */}
                        <div className="relative size-14">
                            <div className="absolute inset-0 rounded-full border-4 border-indigo-100" />
                            <div className="absolute inset-0 rounded-full border-4 border-t-indigo-600 animate-spin" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">Processing payment…</p>
                            <p className="text-xs text-slate-400 mt-1">Please do not close this window</p>
                        </div>
                        {/* Progress steps */}
                        <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
                            <span className="text-indigo-600 font-medium">Authorising</span>
                            <span>→</span>
                            <span>Capturing</span>
                            <span>→</span>
                            <span>Confirming</span>
                        </div>
                    </div>
                )}

                {/* ——— Success stage ——— */}
                {stage === STAGES.SUCCESS && (
                    <div className="px-7 py-10 flex flex-col items-center gap-4 text-center" aria-live="polite">
                        <CheckCircleIcon
                            size={64}
                            aria-hidden="true"
                            className="text-green-500"
                            style={{ animation: 'successPop 0.5s cubic-bezier(0.17,0.89,0.32,1.49) forwards' }}
                        />
                        <div>
                            <p className="font-bold text-slate-800 text-lg">Payment confirmed!</p>
                            <p className="text-sm text-slate-500 mt-1">{currency}{amount.toLocaleString('en-IN')} charged successfully</p>
                        </div>
                        <p className="text-xs text-slate-400">Redirecting to your orders…</p>
                    </div>
                )}

                {/* ——— Declined stage ——— */}
                {stage === STAGES.DECLINED && (
                    <div
                        className="px-7 py-8 flex flex-col items-center gap-4 text-center"
                        aria-live="polite"
                        style={{ animation: 'shake 0.4s ease' }}
                    >
                        <div className="size-14 rounded-full bg-red-100 flex items-center justify-center">
                            <XIcon size={30} className="text-red-500" aria-hidden="true" />
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 text-lg">Payment declined</p>
                            <p className="text-sm text-slate-500 mt-1">Your bank declined this transaction.</p>
                            <p className="text-xs text-slate-400 mt-1">Try card 4242 4242 4242 4242 to succeed.</p>
                        </div>
                        <button onClick={() => setStage(STAGES.FORM)} type="button" className="mt-1 px-6 py-2.5 bg-slate-800 text-white rounded-xl text-sm hover:bg-slate-900 transition">
                            Try again
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default StripeCheckoutModal
