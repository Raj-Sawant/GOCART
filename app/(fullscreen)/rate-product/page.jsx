'use client'
import { useState } from 'react'
import { ArrowLeft, Star } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { addRating } from '@/lib/features/rating/ratingSlice'
import { addProductRating } from '@/lib/features/product/productSlice'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { assets } from '@/assets/assets'

function RateProductForm() {
    const dispatch     = useDispatch()
    const router       = useRouter()
    const searchParams = useSearchParams()

    const orderId   = searchParams.get('orderId')
    const productId = searchParams.get('productId')

    const user     = useSelector(s => s.user.user)
    const orders   = useSelector(s => s.order.list)
    const order    = orders.find(o => o.id === orderId)
    const orderItem= order?.orderItems?.find(i => i.product.id === productId)

    const [rating, setRating] = useState(0)
    const [hover,  setHover]  = useState(0)
    const [review, setReview] = useState('')

    if (!order || !orderItem) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-[var(--text-2)]">
                <p className="text-lg font-semibold">Order not found.</p>
                <button onClick={() => router.back()} type="button" className="text-sm text-[var(--brand)] hover:underline">Go back</button>
            </div>
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (rating === 0) return toast.error('Select a star rating first.')
        if (review.length < 5) return toast.error('Write a short review (at least 5 characters).')
        const entry = {
            rating, review,
            orderId, productId,
            user: { name: user?.name || 'You', image: assets.gs_logo },
            createdAt: new Date().toISOString(),
        }
        dispatch(addRating(entry))
        dispatch(addProductRating({ productId, rating: entry }))
        toast.success('Thanks! Your review is now live.')
        router.push('/orders')
    }

    const displayRating = hover || rating

    return (
        <div className="min-h-screen bg-[var(--bg)]" style={{ animation: 'fadeIn 0.18s var(--out) both' }}>

            {/* Sticky header */}
            <div className="sticky top-0 z-10 bg-[var(--surface)] border-b border-[var(--border)] px-4 sm:px-8 py-4 flex items-center gap-4">
                <button onClick={() => router.back()} type="button" aria-label="Go back"
                    className="text-[var(--text-2)] hover:text-[var(--text)] p-1.5 rounded-full hover:bg-[var(--surface-2)] transition-colors -ml-1">
                    <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <div className="min-w-0 flex-1">
                    <h1 className="text-base font-bold text-[var(--text)]">Rate Product</h1>
                    <p className="text-xs text-[var(--text-3)] truncate">{orderItem.product.name}</p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-2xl mx-auto px-4 sm:px-8 py-10 pb-32">
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                    {/* Star picker */}
                    <div className="flex flex-col items-center gap-5 py-6">
                        <div className="flex items-center gap-3">
                            {[1, 2, 3, 4, 5].map(i => (
                                <button
                                    key={i}
                                    type="button"
                                    aria-label={`${i} star${i !== 1 ? 's' : ''}`}
                                    aria-pressed={rating === i}
                                    onClick={() => setRating(i)}
                                    onMouseEnter={() => setHover(i)}
                                    onMouseLeave={() => setHover(0)}
                                    className="p-1 transition-transform hover:scale-110 active:scale-95"
                                >
                                    <Star
                                        size={40}
                                        aria-hidden="true"
                                        className={`transition-colors duration-100 ${i <= displayRating ? 'text-[var(--brand)] fill-[var(--brand)]' : 'text-[var(--border)]'}`}
                                    />
                                </button>
                            ))}
                        </div>
                        <p className="text-sm font-semibold text-[var(--text-2)]">
                            {displayRating === 0 && 'Tap a star to rate'}
                            {displayRating === 1 && 'Poor'}
                            {displayRating === 2 && 'Fair'}
                            {displayRating === 3 && 'Good'}
                            {displayRating === 4 && 'Very good'}
                            {displayRating === 5 && 'Excellent'}
                        </p>
                    </div>

                    {/* Review */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="rp-review" className="text-[11px] font-semibold text-[var(--text-3)] uppercase tracking-widest">
                            Your review
                        </label>
                        <textarea id="rp-review" rows={6} value={review} onChange={e => setReview(e.target.value)}
                            placeholder="What did you like or dislike? How was the quality? Would you recommend it?"
                            className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-md)] px-4 py-3.5 text-sm text-[var(--text)] placeholder-[var(--text-3)] outline-none focus:border-[var(--brand)] transition-colors resize-none" />
                        <p className="text-xs text-[var(--text-3)] text-right">{review.length} chars</p>
                    </div>

                </form>
            </div>

            {/* Fixed submit bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-[var(--surface)] border-t border-[var(--border)] px-4 sm:px-8 py-4">
                <div className="max-w-2xl mx-auto">
                    <button type="button" onClick={handleSubmit}
                        className="gc-btn w-full py-4 rounded-[var(--r-md)] text-sm font-bold text-white
                            bg-[var(--text)] hover:bg-[var(--brand)] transition-colors">
                        Submit review
                    </button>
                </div>
            </div>
        </div>
    )
}

export default function RateProductPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="size-8 rounded-full border-2 border-[var(--brand)] border-t-transparent animate-spin" /></div>}>
            <RateProductForm />
        </Suspense>
    )
}
