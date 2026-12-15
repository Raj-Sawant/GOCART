'use client'
import { CircleDollarSignIcon, RotateCcwIcon, ShoppingBasketIcon, StarIcon, TagsIcon } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"
import { updateRequestStatus } from "@/lib/features/supportRequest/supportRequestSlice"
import toast from "react-hot-toast"

export default function Dashboard() {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'

    const router = useRouter()
    const dispatch = useDispatch()

    const products = useSelector(state => state.product.list)
    const orders = useSelector(state => state.order.list)
    const requests = useSelector(state => state.supportRequest.list)
    const reviews = products.flatMap((product) => product.rating)

    const handleRequest = async (requestId, status) => {
        dispatch(updateRequestStatus({ requestId, status }))
        return `Request marked as ${status.toLowerCase()}`
    }

    const dashboardData = {
        totalProducts: products.length,
        totalEarnings: orders.reduce((sum, order) => sum + order.total, 0),
        totalOrders: orders.length,
        ratings: reviews,
    }

    const dashboardCardsData = [
        { title: 'Total Products', value: dashboardData.totalProducts, icon: ShoppingBasketIcon },
        { title: 'Total Earnings', value: currency + dashboardData.totalEarnings.toLocaleString('en-IN'), icon: CircleDollarSignIcon },
        { title: 'Total Orders', value: dashboardData.totalOrders, icon: TagsIcon },
        { title: 'Total Ratings', value: dashboardData.ratings.length, icon: StarIcon },
    ]

    return (
        <div className=" text-slate-500 mb-28">
            <h1 className="text-2xl">Seller <span className="text-slate-800 font-medium">Dashboard</span></h1>

            <div className="flex flex-wrap gap-5 my-10 mt-4">
                {
                    dashboardCardsData.map((card) => (
                        <div key={card.title} className="flex items-center gap-11 border border-slate-200 p-3 px-6 rounded-lg">
                            <div className="flex flex-col gap-3 text-xs">
                                <p>{card.title}</p>
                                <b className="text-2xl font-medium text-slate-700">{card.value}</b>
                            </div>
                            <card.icon aria-hidden="true" size={50} className=" w-11 h-11 p-2.5 text-slate-400 bg-slate-100 rounded-full" />
                        </div>
                    ))
                }
            </div>

            <h2 className="text-xl font-medium text-slate-700">Total Reviews</h2>            <div className="mt-5">
                {
                    dashboardData.ratings.slice(0, 6).map((review, index) => (
                        <div key={review.id ?? index} className="flex max-sm:flex-col gap-5 sm:items-center justify-between py-6 border-b border-slate-200 text-sm text-slate-600 max-w-4xl">
                            <div>
                                <div className="flex gap-3">
                                    <Image src={review.user.image} alt={`Profile photo of ${review.user.name}`} className="w-10 aspect-square rounded-full" width={100} height={100} />
                                    <div>
                                        <p className="font-medium">{review.user.name}</p>
                                        <p className="font-light text-slate-500">{new Date(review.createdAt).toDateString()}</p>
                                    </div>
                                </div>
                                <p className="mt-3 text-slate-500 max-w-xs leading-6">{review.review}</p>
                            </div>
                            <div className="flex flex-col justify-between gap-6 sm:items-end">
                                <div className="flex flex-col sm:items-end">
                                    <p className="text-slate-400">{review.product?.category}</p>
                                    <p className="font-medium">{review.product?.name}</p>
                                    <div role="img" aria-label={`Rated ${review.rating} out of 5`} className='flex items-center'>
                                        {Array(5).fill('').map((_, index) => (
                                            <StarIcon key={index} size={17} aria-hidden="true" className='text-transparent mt-0.5' fill={review.rating >= index + 1 ? "#00C950" : "#D1D5DB"} />
                                        ))}
                                    </div>
                                </div>
                                <button onClick={() => router.push(`/product/${review.productId}`)} type="button" className="bg-slate-100 px-5 py-2 hover:bg-slate-200 rounded transition-all">View Product</button>
                            </div>
                        </div>
                    ))
                }
            </div>

            <h2 className="text-xl font-medium text-slate-700 mt-14">Return &amp; Exchange Requests</h2>

            {requests.length === 0 ? (
                <p className="text-sm text-slate-500 mt-5">No return or exchange requests right now. Customer requests on delivered orders will appear here.</p>
            ) : (
                <div className="mt-5 flex flex-col gap-4">
                    {requests.map((request) => (
                        <div key={request.id} className="border border-slate-200 rounded-lg p-5 text-sm flex flex-col lg:flex-row lg:items-center gap-4 max-w-4xl">
                            <div className="flex items-start gap-3 flex-1">
                                <span className="bg-slate-100 text-slate-400 p-2.5 rounded-full"><RotateCcwIcon aria-hidden="true" size={18} /></span>
                                <div>
                                    <p className="font-medium text-slate-700">{request.productName}</p>
                                    <p className="text-slate-500">Order #{request.orderId.slice(-6)} · {request.type === 'REFUND' ? 'Refund' : 'Exchange'} · {new Date(request.createdAt).toDateString()}</p>
                                    <p className="text-slate-400 mt-1">{request.reason}</p>
                                    {request.comments && <p className="text-slate-400 mt-1">“{request.comments}”</p>}
                                </div>
                            </div>
                            <div className="flex items-center gap-3 flex-wrap">
                                <span className={`text-xs px-2.5 py-1 rounded-full ${request.status === 'REQUESTED' ? 'bg-amber-100 text-amber-700' : request.status === 'REJECTED' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                    {request.status.charAt(0) + request.status.slice(1).toLowerCase()}
                                </span>
                                {request.status === 'REQUESTED' && (
                                    <>
                                        <button onClick={() => toast.promise(handleRequest(request.id, request.type === 'REFUND' ? 'REFUNDED' : 'EXCHANGED'), { loading: 'Updating…' })} type="button" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-xs">
                                            {request.type === 'REFUND' ? 'Mark refunded' : 'Mark exchanged'}
                                        </button>
                                        <button onClick={() => toast.promise(handleRequest(request.id, 'REJECTED'), { loading: 'Updating…' })} type="button" className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded text-xs">
                                            Reject
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
