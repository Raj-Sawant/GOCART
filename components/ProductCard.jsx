'use client'
import { Heart, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '@/lib/features/cart/cartSlice'
import { toggleWishlist } from '@/lib/features/wishlist/wishlistSlice'

const MAX_DEG = 6

const StarRow = ({ rating, count }) => (
    <div role="img" aria-label={`Rated ${rating} out of 5`} className="flex items-center gap-0.5 mt-1">
        {Array(5).fill(null).map((_, i) => (
            <svg key={i} aria-hidden="true" width="10" height="10" viewBox="0 0 10 10">
                <polygon
                    points="5,1 6.2,3.8 9.5,4.1 7.2,6.1 7.9,9.3 5,7.6 2.1,9.3 2.8,6.1 0.5,4.1 3.8,3.8"
                    fill={rating > i ? 'var(--brand)' : 'var(--border)'}
                />
            </svg>
        ))}
        <span className="text-[10px] text-[var(--text-3)] ml-1 tabular-nums">({count})</span>
    </div>
)

export default function ProductCard({ product }) {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'
    const dispatch  = useDispatch()
    const tiltRef   = useRef(null)

    const inWishlist = useSelector(s => s.wishlist.ids.includes(product.id))
    const cartQty    = useSelector(s => s.cart.cartItems[product.id] ?? 0)
    const [heartAnim, setHeartAnim] = useState(false)

    const rating   = product.rating.length
        ? product.rating.reduce((a, c) => a + c.rating, 0) / product.rating.length
        : 0
    const discount = product.mrp > product.price
        ? Math.round((product.mrp - product.price) / product.mrp * 100)
        : null

    /* Tilt */
    const onMove = (e) => {
        const el = tiltRef.current; if (!el) return
        const { left, top, width, height } = el.getBoundingClientRect()
        el.style.setProperty('--ry', `${((e.clientX-left)/width -0.5)*MAX_DEG*2}deg`)
        el.style.setProperty('--rx', `${-((e.clientY-top)/height-0.5)*MAX_DEG*2}deg`)
    }
    const onLeave = () => {
        const el = tiltRef.current; if (!el) return
        el.style.setProperty('--rx', '0deg')
        el.style.setProperty('--ry', '0deg')
    }

    /* Heart */
    const onHeart = (e) => {
        e.preventDefault()
        setHeartAnim(false)
        requestAnimationFrame(() => requestAnimationFrame(() => setHeartAnim(true)))
        dispatch(toggleWishlist({ productId: product.id }))
    }

    return (
        <div
            ref={tiltRef}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="tilt-card relative group w-full"
            style={{ animationDelay: '0ms' }}
        >
            {/* Badges */}
            {!product.inStock && (
                <div className="absolute top-2.5 left-2.5 z-10 text-[9px] font-semibold tracking-wide uppercase bg-[var(--text)] text-white px-2 py-0.5 rounded-full">
                    Out of stock
                </div>
            )}
            {discount && product.inStock && (
                <div className="absolute top-2.5 left-2.5 z-10 text-[9px] font-bold tracking-wide uppercase bg-[var(--brand)] text-white px-2 py-0.5 rounded-full">
                    -{discount}%
                </div>
            )}

            {/* Wishlist */}
            <button
                type="button"
                aria-label={inWishlist ? `Remove from wishlist` : `Save to wishlist`}
                onClick={onHeart}
                onAnimationEnd={() => setHeartAnim(false)}
                className={`absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-white shadow-sm
                    opacity-0 group-hover:opacity-100 transition-opacity duration-150
                    ${heartAnim ? 'heart-pop' : ''}`}
            >
                <Heart
                    size={14}
                    aria-hidden="true"
                    style={{
                        color: inWishlist ? 'var(--red)' : 'var(--text-3)',
                        fill:  inWishlist ? 'var(--red)' : 'none',
                        transition: 'color 150ms, fill 150ms',
                    }}
                />
            </button>

            {/* Image */}
            <Link href={`/product/${product.id}`} tabIndex={-1} aria-hidden="true">
                <div className={`bg-[var(--surface-2)] rounded-[var(--r-lg)] overflow-hidden
                    flex items-center justify-center h-44 sm:h-52
                    transition-shadow duration-200 group-hover:shadow-md
                    ${!product.inStock ? 'opacity-50' : ''}`}
                >
                    <Image
                        width={280} height={280}
                        src={product.images[0]}
                        alt={product.name}
                        className="max-h-32 sm:max-h-40 w-auto
                            group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                    />
                </div>
            </Link>

            {/* Info */}
            <div className="pt-3 pb-1">
                <Link href={`/product/${product.id}`} className="block">
                    <p className="text-[13px] font-semibold text-[var(--text)] leading-snug line-clamp-2 hover:text-[var(--brand)] transition-colors duration-150">
                        {product.name}
                    </p>
                </Link>
                <p className="text-[11px] text-[var(--text-3)] mt-0.5 uppercase tracking-wide">
                    {product.category}
                </p>
                <StarRow rating={rating} count={product.rating.length} />
                <div className="flex items-baseline gap-1.5 mt-1.5">
                    <span className="text-sm font-bold text-[var(--text)]">
                        {currency}{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.mrp > product.price && (
                        <span className="text-[11px] text-[var(--text-3)] line-through">
                            {currency}{product.mrp.toLocaleString('en-IN')}
                        </span>
                    )}
                </div>
            </div>

            {/* Add to cart */}
            {product.inStock && (
                <button
                    type="button"
                    aria-label={cartQty > 0 ? 'Add another' : `Add ${product.name} to cart`}
                    onClick={() => dispatch(addToCart({ productId: product.id }))}
                    className="gc-btn mt-2 w-full text-[12px] font-semibold
                        rounded-[var(--r-md)] py-2.5
                        border border-[var(--border)]
                        text-[var(--text-2)] bg-[var(--surface)]
                        hover:bg-[var(--brand)] hover:text-white hover:border-[var(--brand)]
                        transition-all duration-150"
                >
                    <ShoppingCart size={12} aria-hidden="true" />
                    {cartQty > 0 ? `In cart · ${cartQty}` : 'Add to cart'}
                </button>
            )}
        </div>
    )
}
