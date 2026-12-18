'use client'
import { CheckCircle, Package, Truck, Home, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useSelector } from 'react-redux'

function addBusinessDays(date, days) {
    const d = new Date(date)
    let added = 0
    while (added < days) {
        d.setDate(d.getDate() + 1)
        // skip Sunday (0) and Saturday (6)
        if (d.getDay() !== 0 && d.getDay() !== 6) added++
    }
    return d
}

const steps = [
    { icon: CheckCircle, label: 'Order placed',   done: true },
    { icon: Package,     label: 'Processing',     done: true },
    { icon: Truck,       label: 'Shipped',        done: false },
    { icon: Home,        label: 'Delivered',      done: false },
]

export default function OrderConfirmedPage() {
    const orders  = useSelector(s => s.order.list)
    const latest  = orders[0]  // most recently placed order is first

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'

    const minDate = addBusinessDays(new Date(), 3)
    const maxDate = addBusinessDays(new Date(), 5)

    const fmtDate = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
    const expectedWindow = `${fmtDate(minDate)} – ${fmtDate(maxDate)}`

    return (
        <div className="min-h-[80vh] mx-4 sm:mx-6 py-16 page-enter">
            <div className="max-w-2xl mx-auto">

                {/* Success badge */}
                <div className="flex flex-col items-center text-center mb-10">
                    <div className="size-16 rounded-full bg-[var(--brand-lt)] flex items-center justify-center mb-4"
                        style={{ animation: 'successPop 0.5s var(--spring) both' }}>
                        <CheckCircle size={32} className="text-[var(--brand)]" aria-hidden="true" />
                    </div>
                    <h1 className="text-2xl font-bold text-[var(--text)]">Order placed!</h1>
                    {latest && (
                        <p className="text-sm text-[var(--text-2)] mt-1">
                            Order <span className="font-mono text-xs bg-[var(--surface-2)] px-2 py-0.5 rounded">{latest.id}</span>
                        </p>
                    )}
                </div>

                {/* Delivery timeline */}
                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-xl)] p-6 mb-6">
                    <p className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-widest mb-4">Expected delivery</p>
                    <p className="text-xl font-bold text-[var(--text)] mb-5">{expectedWindow}</p>

                    {/* Progress steps */}
                    <div className="flex items-center gap-0">
                        {steps.map((step, i) => (
                            <div key={step.label} className="flex items-center flex-1">
                                <div className="flex flex-col items-center gap-1.5">
                                    <div className={`size-8 rounded-full flex items-center justify-center transition-colors
                                        ${step.done ? 'bg-[var(--brand)] text-white' : 'bg-[var(--surface-2)] text-[var(--text-3)]'}`}>
                                        <step.icon size={15} aria-hidden="true" />
                                    </div>
                                    <span className="text-[10px] text-[var(--text-3)] text-center w-14 leading-tight">{step.label}</span>
                                </div>
                                {i < steps.length - 1 && (
                                    <div className={`flex-1 h-0.5 mb-5 mx-1 rounded
                                        ${step.done ? 'bg-[var(--brand)]' : 'bg-[var(--border)]'}`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Order summary */}
                {latest && (
                    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-xl)] p-6 mb-6">
                        <p className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-widest mb-4">Order summary</p>
                        <div className="flex flex-col gap-3">
                            {latest.orderItems.map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="size-12 bg-[var(--surface-2)] rounded-[var(--r-sm)] flex items-center justify-center shrink-0 overflow-hidden">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={item.product?.images?.[0]?.src || item.product?.images?.[0]} alt={item.product?.name} className="h-10 w-auto object-contain" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-[var(--text)] truncate">{item.product?.name}</p>
                                        <p className="text-xs text-[var(--text-3)]">Qty {item.quantity}</p>
                                    </div>
                                    <p className="text-sm font-semibold text-[var(--text)]">{currency}{item.price.toLocaleString('en-IN')}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-[var(--border)] flex justify-between text-sm font-semibold text-[var(--text)]">
                            <span>Total paid</span>
                            <span>{currency}{latest.total.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                )}

                {/* CTA row */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <Link href="/orders"
                        className="gc-btn flex-1 justify-center py-3 rounded-[var(--r-md)] bg-[var(--text)] text-white text-sm font-semibold hover:bg-[var(--brand)] transition-colors">
                        View my orders
                        <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link href="/shop"
                        className="gc-btn flex-1 justify-center py-3 rounded-[var(--r-md)] border border-[var(--border)] text-[var(--text-2)] text-sm font-medium hover:border-[var(--text)] hover:text-[var(--text)] transition-colors">
                        Continue shopping
                    </Link>
                </div>

            </div>
        </div>
    )
}
