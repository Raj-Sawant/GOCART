'use client'
import OrdersAreaChart from "@/components/OrdersAreaChart"
import { CircleDollarSignIcon, ShoppingBasketIcon, StoreIcon, TagsIcon } from "lucide-react"
import { useSelector } from "react-redux"

export default function AdminDashboard() {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'

    const products = useSelector(state => state.product.list)
    const stores = useSelector(state => state.store.list)
    const orders = useSelector(state => state.order.list)

    const revenue = orders.reduce((sum, order) => sum + order.total, 0)

    const dashboardCardsData = [
        { title: 'Total Products', value: products.length, icon: ShoppingBasketIcon },
        { title: 'Total Revenue', value: currency + revenue.toLocaleString('en-IN'), icon: CircleDollarSignIcon },
        { title: 'Total Orders', value: orders.length, icon: TagsIcon },
        { title: 'Total Stores', value: stores.length, icon: StoreIcon },
    ]

    return (
        <div className="text-slate-500">
            <h1 className="text-2xl">Admin <span className="text-slate-800 font-medium">Dashboard</span></h1>

            {/* Cards */}
            <div className="flex flex-wrap gap-5 my-10 mt-4">
                {
                    dashboardCardsData.map((card) => (
                        <div key={card.title} className="flex items-center gap-10 border border-slate-200 p-3 px-6 rounded-lg">
                            <div className="flex flex-col gap-3 text-xs">
                                <p>{card.title}</p>
                                <b className="text-2xl font-medium text-slate-700">{card.value}</b>
                            </div>
                            <card.icon aria-hidden="true" size={50} className=" w-11 h-11 p-2.5 text-slate-400 bg-slate-100 rounded-full" />
                        </div>
                    ))
                }
            </div>

            {/* Area Chart */}
            <OrdersAreaChart allOrders={orders} />
        </div>
    )
}
