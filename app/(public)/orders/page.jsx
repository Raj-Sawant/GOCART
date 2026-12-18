'use client'
import OrderCard from "@/components/OrderCard"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useSelector } from "react-redux"

export default function Orders() {
    const orders = useSelector(state => state.order.list)

    return (
        <div className="min-h-[70vh] mx-4 sm:mx-6 pb-20 page-enter">
            <div className="max-w-5xl mx-auto">
                <div className="my-8 sm:my-10">
                    <h1 className="text-2xl font-bold text-[var(--text)]">My Orders</h1>
                    <p className="text-sm text-[var(--text-2)] mt-1">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
                </div>

                {orders.length > 0 ? (
                    <div className="flex flex-col gap-4">
                        {orders.map(order => (
                            <OrderCard key={order.id} order={order} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 gap-4 text-[var(--text-3)]">
                        <ShoppingBag size={40} className="opacity-20" aria-hidden="true" />
                        <p className="text-lg font-semibold text-[var(--text-2)]">No orders yet</p>
                        <Link href="/shop"
                            className="gc-btn bg-[var(--text)] text-white text-sm px-7 py-2.5 rounded-full hover:bg-[var(--brand)] transition-colors">
                            Start shopping
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}
