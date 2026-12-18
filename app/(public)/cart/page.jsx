'use client'
import Counter from "@/components/Counter"
import OrderSummary from "@/components/OrderSummary"
import PageTitle from "@/components/PageTitle"
import { deleteItemFromCart } from "@/lib/features/cart/cartSlice"
import { Trash2Icon, ShoppingBagIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"

const FREE_SHIPPING_AT = 499

export default function Cart() {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'
    const { cartItems } = useSelector(state => state.cart)
    const products = useSelector(state => state.product.list)
    const dispatch = useDispatch()

    // Keys being removed — plays collapse animation (#20)
    const [removingIds, setRemovingIds] = useState(new Set())

    const cartArray = (() => {
        const arr = []
        for (const [key, value] of Object.entries(cartItems)) {
            const product = products.find(p => p.id === key)
            if (product) arr.push({ ...product, quantity: value })
        }
        return arr
    })()

    const totalPrice = cartArray.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const shippingProgress = Math.min((totalPrice / FREE_SHIPPING_AT) * 100, 100)
    const remaining = Math.max(FREE_SHIPPING_AT - totalPrice, 0)

    const handleRemove = (productId, name) => {
        setRemovingIds(prev => new Set([...prev, productId]))
        setTimeout(() => {
            dispatch(deleteItemFromCart({ productId }))
            setRemovingIds(prev => { const s = new Set(prev); s.delete(productId); return s })
        }, 310) // matches collapse animation duration
    }

    return cartArray.length > 0 ? (
        <div className="min-h-screen mx-4 sm:mx-6 pb-20 page-enter">
            <div className="max-w-7xl mx-auto">
                <PageTitle heading="My Cart" text={`${cartArray.length} item${cartArray.length !== 1 ? 's' : ''}`} linkText="Continue shopping" path="/shop" />

                {/* Free shipping bar */}
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl max-w-3xl">
                    {remaining > 0 ? (
                        <p className="text-sm text-green-700">Add <strong>{currency}{remaining.toLocaleString('en-IN')}</strong> more for free shipping!</p>
                    ) : (
                        <p className="text-sm text-green-700 font-semibold">🎉 You've unlocked free shipping!</p>
                    )}
                    <div className="mt-2.5 h-1.5 bg-green-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full transition-all duration-700" style={{ width: `${shippingProgress}%` }} />
                    </div>
                </div>

                <div className="flex items-start justify-between gap-8 max-lg:flex-col">

                    {/* Items — delete collapse animation (#20) */}
                    <div className="w-full max-w-3xl">
                        {cartArray.map((item) => (
                            <div
                                key={item.id}
                                className={`flex gap-4 py-5 border-b border-[var(--border)] ${removingIds.has(item.id) ? 'item-removing overflow-hidden' : ''}`}
                            >
                                <div className="bg-[#F5F5F5] rounded-xl flex items-center justify-center size-24 shrink-0">
                                    <Image src={item.images[0]} className="h-16 w-auto" alt={item.name} width={60} height={60} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <p className="font-semibold text-[var(--text)] leading-tight truncate">{item.name}</p>
                                            <p className="text-xs text-[var(--text-2)] mt-0.5">{item.category}</p>
                                        </div>
                                        <button
                                            onClick={() => handleRemove(item.id, item.name)}
                                            aria-label={`Remove ${item.name} from cart`}
                                            type="button"
                                            className="btn text-slate-300 hover:text-red-500 transition-colors p-1 shrink-0"
                                        >
                                            <Trash2Icon aria-hidden="true" size={16} />
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                                        <Counter productId={item.id} />
                                        <div className="text-right">
                                            <p className="font-bold text-[var(--text)]">{currency}{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                            <p className="text-xs text-[var(--text-2)]">{currency}{item.price.toLocaleString('en-IN')} each</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <OrderSummary totalPrice={totalPrice} items={cartArray} />
                </div>
            </div>
        </div>
    ) : (
        <div className="min-h-[80vh] flex flex-col items-center justify-center gap-5 text-[var(--text-2)] page-enter">
            <ShoppingBagIcon size={48} className="opacity-20" aria-hidden="true" />
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text)]">Your cart is empty</h1>
            <Link href="/shop" className="gc-btn bg-[var(--text)] text-white text-sm px-8 py-3 rounded-full hover:bg-[var(--brand)] transition-colors">
                Start shopping
            </Link>
        </div>
    )
}
