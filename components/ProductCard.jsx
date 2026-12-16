'use client'
import { Heart, ShoppingCart, StarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '@/lib/features/cart/cartSlice'
import { toggleWishlist } from '@/lib/features/wishlist/wishlistSlice'

const ProductCard = ({ product }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'
    const dispatch = useDispatch()

    const inWishlist = useSelector(state => state.wishlist.ids.includes(product.id))
    const inCart = useSelector(state => Boolean(state.cart.cartItems[product.id]))

    const rating = product.rating.length
        ? Math.round(product.rating.reduce((acc, curr) => acc + curr.rating, 0) / product.rating.length)
        : 0

    const discount = product.mrp > product.price
        ? Math.round((product.mrp - product.price) / product.mrp * 100)
        : null

    return (
        <div className="relative group max-xl:mx-auto w-full sm:w-60">
            {/* Out of stock ribbon */}
            {!product.inStock && (
                <div aria-label="Out of stock" className="absolute top-2 left-2 z-10 text-[10px] font-semibold bg-slate-800/80 text-white px-2 py-0.5 rounded-full">
                    Out of stock
                </div>
            )}

            {/* Discount badge */}
            {discount && product.inStock && (
                <div aria-label={`${discount}% off`} className="absolute top-2 left-2 z-10 text-[10px] font-semibold bg-green-500 text-white px-2 py-0.5 rounded-full">
                    -{discount}%
                </div>
            )}

            {/* Wishlist toggle */}
            <button
                type="button"
                aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                onClick={(e) => { e.preventDefault(); dispatch(toggleWishlist({ productId: product.id })) }}
                className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white/90 shadow-sm opacity-0 group-hover:opacity-100 transition"
            >
                <Heart
                    size={16}
                    aria-hidden="true"
                    className={`transition ${inWishlist ? 'fill-red-500 text-red-500' : 'text-slate-400'}`}
                />
            </button>

            <Link href={`/product/${product.id}`} className="block">
                <div className={`bg-[#F5F5F5] h-40 sm:h-64 rounded-xl flex items-center justify-center overflow-hidden transition-shadow group-hover:shadow-md ${!product.inStock && 'opacity-60'}`}>
                    <Image
                        width={500} height={500}
                        className="max-h-32 sm:max-h-44 w-auto group-hover:scale-105 transition duration-300"
                        src={product.images[0]}
                        alt={product.name}
                    />
                </div>
                <div className="pt-2.5 px-0.5">
                    <p className="text-sm text-slate-800 font-medium leading-tight line-clamp-2">{product.name}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{product.category}</p>
                    <div role="img" aria-label={`Rated ${rating} out of 5`} className="flex mt-1">
                        {Array(5).fill('').map((_, i) => (
                            <StarIcon key={i} size={12} aria-hidden="true" className="text-transparent" fill={rating > i ? "#00C950" : "#D1D5DB"} />
                        ))}
                        <span className="text-[10px] text-slate-400 ml-1">({product.rating.length})</span>
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                        <p className="text-sm font-semibold text-slate-800">{currency}{product.price.toLocaleString('en-IN')}</p>
                        {product.mrp > product.price && (
                            <p className="text-xs text-slate-400 line-through">{currency}{product.mrp.toLocaleString('en-IN')}</p>
                        )}
                    </div>
                </div>
            </Link>

            {/* Quick add-to-cart */}
            {product.inStock && (
                <button
                    type="button"
                    aria-label={inCart ? `${product.name} already in cart` : `Add ${product.name} to cart`}
                    onClick={() => dispatch(addToCart({ productId: product.id }))}
                    className="mt-2 w-full flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg py-2 hover:bg-green-500 hover:text-white hover:border-green-500 active:scale-95 transition-all"
                >
                    <ShoppingCart size={13} aria-hidden="true" />
                    {inCart ? 'In cart · Add more' : 'Add to cart'}
                </button>
            )}
        </div>
    )
}

export default ProductCard
