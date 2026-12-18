'use client'
import Image from "next/image"
import { useState } from "react"
import { useSelector } from "react-redux"
import { Calendar, MapPin, RotateCcw, Package, Truck, CheckCircle, Clock } from "lucide-react"
import Rating from "./Rating"
import RatingModal from "./RatingModal"
import SupportRequestModal from "./SupportRequestModal"

/* Expected delivery: 3–5 business days from order placement */
function businessDaysLater(isoDate, days) {
    const d = new Date(isoDate)
    let added = 0
    while (added < days) {
        d.setDate(d.getDate() + 1)
        if (d.getDay() !== 0 && d.getDay() !== 6) added++
    }
    return d
}

function fmt(d) {
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

const STATUS_META = {
    ORDER_PLACED: { label: 'Order placed',  color: 'bg-blue-50 text-blue-700',   Icon: Package },
    PROCESSING:   { label: 'Processing',    color: 'bg-amber-50 text-amber-700', Icon: Clock },
    SHIPPED:      { label: 'Shipped',       color: 'bg-indigo-50 text-indigo-700', Icon: Truck },
    DELIVERED:    { label: 'Delivered',     color: 'bg-green-50 text-[var(--brand)]', Icon: CheckCircle },
}

export default function OrderCard({ order }) {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'

    const [ratingModal,  setRatingModal]  = useState(null)
    const [requestModal, setRequestModal] = useState(null)

    const { ratings }  = useSelector(s => s.rating)
    const requests     = useSelector(s => s.supportRequest.list)

    const isDelivered  = order.status === 'DELIVERED'
    const statusKey    = order.status?.toUpperCase().replace(/ /g, '_') || 'ORDER_PLACED'
    const meta         = STATUS_META[statusKey] || STATUS_META.ORDER_PLACED

    const minDate = businessDaysLater(order.createdAt, 3)
    const maxDate = businessDaysLater(order.createdAt, 5)

    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-xl)] overflow-hidden"
            style={{ animation: 'rowIn 0.28s var(--out) both' }}>

            {/* Order header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface-2)]">
                <div className="flex items-center gap-3 text-xs text-[var(--text-2)]">
                    <span className="font-mono text-[var(--text-3)]">#{order.id.slice(-8).toUpperCase()}</span>
                    <span>·</span>
                    <span>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    <span>·</span>
                    <span>{order.paymentMethod === 'STRIPE' ? 'Paid by card' : 'Cash on delivery'}</span>
                </div>
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${meta.color}`}>
                    <meta.Icon size={12} aria-hidden="true" />
                    {meta.label}
                </span>
            </div>

            {/* Column headers — desktop only */}
            <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto] gap-6 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-3)] border-b border-[var(--border)]">
                <span>Product</span>
                <span className="w-28 text-center">Total price</span>
                <span className="w-44">Delivery</span>
                <span className="w-36 text-center">Actions</span>
            </div>

            {/* Items */}
            <div className="divide-y divide-[var(--border)]">
                {order.orderItems.map((item, idx) => {
                    const request  = requests.find(r => r.orderId === order.id && r.productId === item.product.id)
                    const myRating = ratings.find(r => r.orderId === order.id && r.productId === item.product.id)

                    return (
                        <div key={idx} className="grid md:grid-cols-[1fr_auto_auto_auto] gap-4 md:gap-6 items-center px-5 py-4">

                            {/* Product info */}
                            <div className="flex items-center gap-4 min-w-0">
                                <div className="size-16 md:size-14 bg-[var(--surface-2)] rounded-[var(--r-md)] flex items-center justify-center shrink-0 overflow-hidden">
                                    <Image
                                        src={item.product.images[0]}
                                        alt={item.product.name}
                                        width={52} height={52}
                                        className="h-12 w-auto object-contain"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-[var(--text)] leading-tight truncate max-w-xs">{item.product.name}</p>
                                    <p className="text-xs text-[var(--text-3)] mt-0.5">{currency}{item.price.toLocaleString('en-IN')} · Qty {item.quantity}</p>
                                    {/* Mobile: show total + delivery inline */}
                                    <p className="md:hidden text-xs text-[var(--text-2)] mt-1 font-semibold">
                                        {currency}{(item.price * item.quantity).toLocaleString('en-IN')}
                                    </p>
                                </div>
                            </div>

                            {/* Total price — desktop */}
                            <div className="hidden md:block w-28 text-center">
                                <p className="text-sm font-bold text-[var(--text)]">{currency}{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                            </div>

                            {/* Delivery column */}
                            <div className="hidden md:block w-44">
                                {isDelivered ? (
                                    <div className="flex items-center gap-1.5 text-xs text-[var(--brand)]">
                                        <CheckCircle size={13} aria-hidden="true" className="shrink-0" />
                                        <span className="font-medium">Delivered</span>
                                    </div>
                                ) : (
                                    <div className="text-xs text-[var(--text-2)]">
                                        <div className="flex items-center gap-1.5 mb-0.5">
                                            <Calendar size={12} aria-hidden="true" className="text-[var(--text-3)] shrink-0" />
                                            <span className="text-[var(--text-3)] font-medium">Expected by</span>
                                        </div>
                                        <p className="font-semibold text-[var(--text)]">{fmt(maxDate)}</p>
                                        <p className="text-[var(--text-3)] mt-0.5">From {fmt(minDate)}</p>
                                    </div>
                                )}
                            </div>

                            {/* Mobile: delivery row */}
                            <div className="md:hidden flex items-center gap-1.5 text-xs mt-1">
                                {isDelivered ? (
                                    <span className="text-[var(--brand)] font-medium flex items-center gap-1">
                                        <CheckCircle size={12} aria-hidden="true" /> Delivered
                                    </span>
                                ) : (
                                    <span className="text-[var(--text-3)] flex items-center gap-1">
                                        <Calendar size={12} aria-hidden="true" /> Expected by {fmt(maxDate)}
                                    </span>
                                )}
                            </div>

                            {/* Actions column */}
                            <div className="md:w-36 flex flex-wrap items-center gap-2 md:justify-center">
                                {isDelivered ? (
                                    myRating ? (
                                        <div className="flex flex-col items-start gap-1">
                                            <Rating value={myRating.rating} />
                                            {/* Return / exchange if no request yet */}
                                            {!request && (
                                                <button
                                                    type="button"
                                                    onClick={() => setRequestModal(item)}
                                                    className="flex items-center gap-1 text-[11px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors"
                                                >
                                                    <RotateCcw size={11} aria-hidden="true" />
                                                    Return / Exchange
                                                </button>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-start gap-1.5">
                                            <button
                                                onClick={() => setRatingModal({ orderId: order.id, productId: item.product.id, productName: item.product.name })}
                                                type="button"
                                                className="text-[12px] font-semibold text-[var(--brand)] hover:underline transition"
                                            >
                                                Rate product
                                            </button>
                                            {!request && (
                                                <button
                                                    type="button"
                                                    onClick={() => setRequestModal(item)}
                                                    className="flex items-center gap-1 text-[11px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors"
                                                >
                                                    <RotateCcw size={11} aria-hidden="true" />
                                                    Return / Exchange
                                                </button>
                                            )}
                                        </div>
                                    )
                                ) : (
                                    /* Order not delivered — show request status or nothing */
                                    request ? (
                                        <span className={`text-[11px] px-2.5 py-1 rounded-full font-medium
                                            ${request.status === 'REQUESTED' ? 'bg-amber-50 text-amber-700' :
                                              request.status === 'REJECTED'  ? 'bg-red-50 text-red-700' :
                                                                               'bg-green-50 text-[var(--brand)]'}`}>
                                            {request.type === 'REFUND' ? 'Refund' : 'Exchange'} · {request.status.charAt(0) + request.status.slice(1).toLowerCase()}
                                        </span>
                                    ) : (
                                        <span className="text-[11px] text-[var(--text-3)]">Pending delivery</span>
                                    )
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Order footer — address + total */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[var(--surface-2)] border-t border-[var(--border)]">
                {order.address && (
                    <div className="flex items-start gap-1.5 text-xs text-[var(--text-2)] max-w-xs">
                        <MapPin size={12} aria-hidden="true" className="text-[var(--text-3)] mt-0.5 shrink-0" />
                        <span>
                            {order.address.name}, {order.address.street}, {order.address.city}, {order.address.state} {order.address.zip}
                        </span>
                    </div>
                )}
                <p className="text-sm font-bold text-[var(--text)]">
                    Order total: {currency}{order.total.toLocaleString('en-IN')}
                </p>
            </div>

            {ratingModal  && <RatingModal ratingModal={ratingModal} setRatingModal={setRatingModal} />}
            {requestModal && <SupportRequestModal order={order} item={requestModal} setShowRequestModal={setRequestModal} />}
        </div>
    )
}
