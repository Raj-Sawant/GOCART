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

    const [cartArray, setCartArray] = useState([])
    const [totalPrice, setTotalPrice] = useState(0)

    useEffect(() => {
        if (products.length === 0) return
        let total = 0
        const arr = []
        for (const [key, value] of Object.entries(cartItems)) {
            const product = products.find(p => p.id === key)
            if (product) {
                arr.push({ ...product, quantity: value })
                total += product.price * value
            }
        }
        setCartArray(arr)
        setTotalPrice(total)
    }, [cartItems, products])

    const shippingProgress = Math.min((totalPrice / FREE_SHIPPING_AT) * 100, 100)
    const remaining = Math.max(FREE_SHIPPING_AT - totalPrice, 0)

    return cartArray.length > 0 ? (
        <div className="min-h-screen mx-6 text-slate-800 pb-20">
            <div className="max-w-7xl mx-auto">
                <PageTitle heading="My Cart" text={`${cartArray.length} item${cartArray.length !== 1 ? 's' : ''}`} linkText="Continue shopping" path="/shop" />

                {/* Free shipping progress */}
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl max-w-4xl">
                    {remaining > 0 ? (
                        <p className="text-sm text-green-700">Add <strong>{currency}{remaining.toLocaleString('en-IN')}</strong> more for free shipping!</p>
                    ) : (
                        <p className="text-sm text-green-700 font-medium">🎉 You've unlocked free shipping!</p>
                    )}
                    <div className="mt-2 h-1.5 bg-green-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 transition-all duration-500 rounded-full" style={{ width: `${shippingProgress}%` }} />
                    </div>
                </div>

                <div className="flex items-start justify-between gap-8 max-lg:flex-col">

                    {/* Cart items */}
                    <div className="w-full max-w-3xl space-y-0 divide-y divide-slate-100">
                        {cartArray.map((item) => (
                            <div key={item.id} className="flex gap-4 py-5" style={{ animation: 'rowIn 0.25s ease forwards' }}>
                                <div className="bg-slate-50 rounded-xl flex items-center justify-center size-24 shrink-0">
                                    <Image src={item.images[0]} className="h-16 w-auto" alt={item.name} width={60} height={60} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="font-medium text-slate-800 leading-tight truncate">{item.name}</p>
                                            <p className="text-xs text-slate-400 mt-0.5">{item.category}</p>
                                        </div>
                                        <button onClick={() => dispatch(deleteItemFromCart({ productId: item.id }))} aria-label={`Remove ${item.name} from cart`} type="button" className="text-slate-300 hover:text-red-500 transition shrink-0 mt-0.5">
                                            <Trash2Icon aria-hidden="true" size={16} />
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                                        <Counter productId={item.id} />
                                        <div className="text-right">
                                            <p className="font-semibold text-slate-800">{currency}{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                            <p className="text-xs text-slate-400">{currency}{item.price.toLocaleString('en-IN')} each</p>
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
        <div className="min-h-[80vh] flex flex-col items-center justify-center gap-5 text-slate-400">
            <ShoppingBagIcon size={48} className="opacity-20" aria-hidden="true" />
            <h1 className="text-2xl sm:text-3xl font-semibold">Your cart is empty</h1>
            <Link href="/shop" className="bg-slate-800 text-white text-sm px-7 py-3 rounded-full hover:bg-slate-900 transition">
                Start shopping
            </Link>
        </div>
    )
}
