'use client'
import { Plus, PenLine, X, ChevronDown, Zap } from 'lucide-react'
import { useState } from 'react'
import AddressModal from './AddressModal'
import StripeCheckoutModal from './StripeCheckoutModal'
import { clearCart } from '@/lib/features/cart/cartSlice'
import { addOrder } from '@/lib/features/order/orderSlice'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

const FREE_SHIPPING_AT = 499
const SHIPPING_FEE     = 49

export default function OrderSummary({ totalPrice, items, onBuyNow }) {

    const currency  = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'
    const router    = useRouter()
    const dispatch  = useDispatch()

    const addressList = useSelector(s => s.address.list)
    const coupons     = useSelector(s => s.coupon.list)
    const isPlusMember= useSelector(s => s.user.isPlusMember)

    const [paymentMethod,    setPaymentMethod]    = useState('COD')
    const [selectedAddress,  setSelectedAddress]  = useState(null)
    const [showAddressModal, setShowAddressModal] = useState(false)
    const [showStripe,       setShowStripe]       = useState(false)
    const [couponInput,      setCouponInput]      = useState('')
    const [coupon,           setCoupon]           = useState(null)

    const shipping  = totalPrice >= FREE_SHIPPING_AT || isPlusMember ? 0 : SHIPPING_FEE
    const discount  = coupon ? Math.round(coupon.discount / 100 * totalPrice) : 0
    const grandTotal= totalPrice + shipping - discount

    /* ── Coupon ──────────────────────────────────────────────────────── */
    const applyCoupon = (e) => {
        e.preventDefault()
        const code  = couponInput.trim().toUpperCase()
        const found = coupons.find(c => c.code.toUpperCase() === code)
        if (!found)                        return toast.error('Invalid coupon. Try NEW20 or OFF10.')
        if (new Date(found.expiresAt) < new Date()) return toast.error('This coupon has expired.')
        if (found.forMember && !isPlusMember)       return toast.error('PLUS10 is a Plus-member coupon.')
        setCoupon(found)
        toast.success(`${found.code} applied — ${found.discount}% off!`)
    }

    /* ── Order ───────────────────────────────────────────────────────── */
    const buildOrder = (isPaid) => ({
        id:          `ord_${Date.now()}`,
        total:       grandTotal,
        status:      'ORDER_PLACED',
        paymentMethod,
        isPaid,
        isCouponUsed:Boolean(coupon),
        coupon:      coupon || null,
        createdAt:   new Date().toISOString(),
        updatedAt:   new Date().toISOString(),
        address:     selectedAddress,
        orderItems:  items.map(item => ({
            orderId:   null,
            productId: item.id,
            quantity:  item.quantity,
            price:     item.price,
            product:   item,
        })),
    })

    const finalise = (isPaid) => {
        dispatch(addOrder(buildOrder(isPaid)))
        dispatch(clearCart())
        router.push('/order-confirmed')
    }

    const validate = () => {
        if (!selectedAddress) {
            toast.error('Please select or add a delivery address.')
            return false
        }
        return true
    }

    const placeOrder = () => {
        if (!validate()) return
        if (paymentMethod === 'STRIPE') { setShowStripe(true); return }
        finalise(false)
    }

    /* ── Buy Now (single click to pay) ──────────────────────────────── */
    const buyNow = () => {
        if (!validate()) return
        setPaymentMethod('STRIPE')
        setShowStripe(true)
    }

    /* ─────────────────────────────────────────────────────────────────── */
    return (
        <div className="w-full lg:max-w-80 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-xl)] p-6 text-sm text-[var(--text-2)] shrink-0">
            <h2 className="text-base font-semibold text-[var(--text)] mb-4">Payment Summary</h2>

            {/* Payment method */}
            <fieldset className="mb-4">
                <legend className="text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-widest mb-2">Payment method</legend>
                <div className="space-y-2">
                    {[
                        { id: 'COD',    label: 'Cash on Delivery' },
                        { id: 'STRIPE', label: 'Pay with Card (Stripe)' },
                    ].map(({ id, label }) => (
                        <label key={id} className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-[var(--r-md)] border-2 cursor-pointer transition-colors
                            ${paymentMethod === id ? 'border-[var(--brand)] bg-[var(--brand-lt)]' : 'border-[var(--border)] hover:border-[var(--text-3)]'}`}>
                            <input type="radio" name="payment" value={id} checked={paymentMethod === id} onChange={() => setPaymentMethod(id)} className="sr-only" />
                            <span className={`size-4 rounded-full border-2 flex items-center justify-center shrink-0
                                ${paymentMethod === id ? 'border-[var(--brand)]' : 'border-[var(--border)]'}`}>
                                {paymentMethod === id && <span className="size-2 rounded-full bg-[var(--brand)]" />}
                            </span>
                            <span className={`text-sm ${paymentMethod === id ? 'text-[var(--brand)] font-medium' : 'text-[var(--text-2)]'}`}>{label}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            {/* Address */}
            <div className="mb-4">
                <p className="text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-widest mb-2">Address</p>
                {selectedAddress ? (
                    <div className="flex items-start gap-2 p-3 bg-[var(--surface-2)] rounded-[var(--r-md)]">
                        <p className="flex-1 text-xs text-[var(--text)]">
                            {selectedAddress.name}, {selectedAddress.street}, {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zip}
                        </p>
                        <button type="button" aria-label="Change address" onClick={() => setSelectedAddress(null)}
                            className="text-[var(--text-3)] hover:text-[var(--text)] shrink-0 mt-0.5">
                            <PenLine size={14} aria-hidden="true" />
                        </button>
                    </div>
                ) : (
                    <div>
                        {addressList.length > 0 && (
                            <div className="relative">
                                <select
                                    aria-label="Delivery address"
                                    className="w-full appearance-none bg-[var(--surface-2)] border border-[var(--border)] rounded-[var(--r-md)] px-3.5 py-2.5 pr-8 text-sm text-[var(--text)] outline-none focus:border-[var(--brand)] mb-2"
                                    defaultValue=""
                                    onChange={e => setSelectedAddress(addressList[e.target.value])}
                                >
                                    <option value="" disabled>Select Address</option>
                                    {addressList.map((a, i) => (
                                        <option key={a.id ?? i} value={i}>{a.name}, {a.city}, {a.state}, {a.zip}</option>
                                    ))}
                                </select>
                                <ChevronDown size={13} aria-hidden="true" className="absolute right-3 top-3 text-[var(--text-3)] pointer-events-none" />
                            </div>
                        )}
                        <button type="button" onClick={() => setShowAddressModal(true)}
                            className="flex items-center gap-1 text-[var(--text-2)] hover:text-[var(--text)] text-xs font-medium transition-colors">
                            <Plus size={13} aria-hidden="true" /> Add address
                        </button>
                    </div>
                )}
            </div>

            {/* Totals */}
            <div className="border-t border-[var(--border)] pt-4 space-y-1.5">
                <div className="flex justify-between text-xs">
                    <span>Subtotal</span>
                    <span className="font-medium text-[var(--text)]">{currency}{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs">
                    <span>Shipping</span>
                    <span className={`font-medium ${shipping === 0 ? 'text-[var(--brand)]' : 'text-[var(--text)]'}`}>
                        {shipping === 0 ? 'Free' : `${currency}${shipping}`}
                    </span>
                </div>
                {coupon && (
                    <div className="flex justify-between text-xs">
                        <span>Coupon ({coupon.code})</span>
                        <span className="font-medium text-[var(--brand)]">-{currency}{discount.toLocaleString('en-IN')}</span>
                    </div>
                )}
            </div>

            {/* Coupon */}
            {!coupon ? (
                <form onSubmit={applyCoupon} className="flex gap-2 mt-3">
                    <input
                        value={couponInput}
                        onChange={e => setCouponInput(e.target.value)}
                        aria-label="Coupon code"
                        type="text"
                        placeholder="Coupon Code"
                        className="flex-1 bg-[var(--surface-2)] border border-[var(--border)] rounded-[var(--r-md)] px-3.5 py-2 text-xs text-[var(--text)] placeholder-[var(--text-3)] outline-none focus:border-[var(--brand)]"
                    />
                    <button type="submit"
                        className="gc-btn px-4 py-2 rounded-[var(--r-md)] bg-[var(--text)] text-white text-xs font-semibold hover:bg-[var(--brand)] transition-colors">
                        Apply
                    </button>
                </form>
            ) : (
                <div className="flex items-center justify-between mt-3 px-3 py-2 bg-[var(--brand-lt)] rounded-[var(--r-md)] text-xs">
                    <span className="text-[var(--brand)] font-medium">{coupon.code} · {coupon.discount}% off</span>
                    <button type="button" aria-label="Remove coupon" onClick={() => { setCoupon(null); setCouponInput('') }}
                        className="text-[var(--brand)] hover:text-[var(--red)] transition-colors">
                        <X size={14} aria-hidden="true" />
                    </button>
                </div>
            )}

            {/* Grand total */}
            <div className="flex justify-between items-baseline mt-4 pt-4 border-t border-[var(--border)]">
                <span className="text-sm font-semibold text-[var(--text)]">Total</span>
                <span className="text-xl font-bold text-[var(--text)]">{currency}{grandTotal.toLocaleString('en-IN')}</span>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2.5 mt-4">
                {/* Buy Now — goes straight to Stripe */}
                <button
                    type="button"
                    onClick={buyNow}
                    className="gc-btn w-full py-3 rounded-[var(--r-md)] bg-[var(--brand)] text-white text-sm font-bold hover:opacity-90 transition-opacity gap-1.5"
                >
                    <Zap size={15} aria-hidden="true" />
                    Buy now
                </button>

                {/* Place order (COD or Stripe) */}
                <button
                    type="button"
                    onClick={placeOrder}
                    className="gc-btn w-full py-2.5 rounded-[var(--r-md)] border-2 border-[var(--text)] text-[var(--text)] text-sm font-semibold hover:bg-[var(--text)] hover:text-white transition-colors"
                >
                    {paymentMethod === 'STRIPE' ? `Pay ${currency}${grandTotal.toLocaleString('en-IN')}` : 'Place order'}
                </button>
            </div>

            {showAddressModal && (
                <AddressModal setShowAddressModal={setShowAddressModal} onSaved={a => setSelectedAddress(a)} />
            )}

            {showStripe && (
                <StripeCheckoutModal
                    amount={grandTotal}
                    currency={currency}
                    onSuccess={() => { setShowStripe(false); finalise(true) }}
                    onClose={() => setShowStripe(false)}
                />
            )}
        </div>
    )
}
