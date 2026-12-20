'use client'
import React from 'react'
import toast from 'react-hot-toast'
import { X, Tag } from 'lucide-react'

export default function Banner() {
    const [isOpen, setIsOpen] = React.useState(true)
    const [expanded, setExpanded] = React.useState(false)

    const handleClaim = () => {
        navigator.clipboard.writeText('NEW20')
        toast.success('Coupon NEW20 copied!')
        setIsOpen(false)
    }

    if (!isOpen) return null

    return (
        <div
            className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
            style={{ animation: 'fadeUp 0.3s var(--out) both' }}
        >
            {/* Expanded card */}
            {expanded && (
                <div
                    className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-xl)] shadow-2xl p-5 w-72"
                    style={{ animation: 'scaleIn 0.2s var(--spring) both' }}
                >
                    <div className="flex items-start justify-between mb-3">
                        <div>
                            <p className="text-sm font-bold text-[var(--text)]">First order offer</p>
                            <p className="text-xs text-[var(--text-2)] mt-0.5">Use code at checkout</p>
                        </div>
                        <button onClick={() => setIsOpen(false)} type="button" aria-label="Dismiss offer"
                            className="text-[var(--text-3)] hover:text-[var(--text)] p-1 -mt-0.5">
                            <X size={16} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between bg-[var(--brand-lt)] border border-green-200 rounded-[var(--r-md)] px-4 py-3 mb-4">
                        <span className="text-lg font-bold tracking-widest text-[var(--brand)]">NEW20</span>
                        <span className="text-xs font-semibold text-[var(--brand)] bg-green-100 px-2 py-1 rounded-full">20% OFF</span>
                    </div>

                    <p className="text-xs text-[var(--text-3)] mb-3 leading-relaxed">
                        Get 20% off your first order. Valid on all categories. No minimum order value.
                    </p>

                    <button onClick={handleClaim} type="button"
                        className="gc-btn w-full py-2.5 rounded-[var(--r-md)] bg-[var(--text)] text-white text-sm font-semibold hover:bg-[var(--brand)] transition-colors">
                        Copy code and apply
                    </button>
                </div>
            )}

            {/* Floating pill button */}
            <button
                onClick={() => setExpanded(o => !o)}
                type="button"
                aria-label="View first order discount"
                aria-expanded={expanded}
                className="gc-btn flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-700 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-150"
            >
                <Tag size={14} aria-hidden="true" />
                20% OFF — New user
            </button>
        </div>
    )
}
