'use client'
import Image from "next/image";
import { DotIcon, RotateCcwIcon } from "lucide-react";
import { useSelector } from "react-redux";
import Rating from "./Rating";
import RatingModal from "./RatingModal";
import SupportRequestModal from "./SupportRequestModal";
import { useState } from "react";

const OrderItem = ({ order }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹';
    const [ratingModal, setRatingModal] = useState(null);
    const [requestModal, setRequestModal] = useState(null);

    const { ratings } = useSelector(state => state.rating);
    const requests = useSelector(state => state.supportRequest.list);

    const isDelivered = order.status === "DELIVERED"

    return (
        <>
            <tr className="text-sm">
                <td className="text-left">
                    <div className="flex flex-col gap-6">
                        {order.orderItems.map((item, index) => {
                            const request = requests.find((request) => order.id === request.orderId && item.product.id === request.productId)
                            return (
                                <div key={index} className="flex items-center gap-4">
                                    <div className="w-20 aspect-square bg-slate-100 flex items-center justify-center rounded-md">
                                        <Image
                                            className="h-14 w-auto"
                                            src={item.product.images[0]}
                                            alt={item.product.name}
                                            width={50}
                                            height={50}
                                        />
                                    </div>
                                    <div className="flex flex-col justify-center text-sm">
                                        <p className="font-medium text-slate-600 text-base">{item.product.name}</p>
                                        <p>{currency}{item.price.toLocaleString('en-IN')} Qty : {item.quantity} </p>
                                        <p className="mb-1">{new Date(order.createdAt).toDateString()}</p>
                                        <div className="flex flex-wrap items-center gap-3">
                                            {ratings.find(rating => order.id === rating.orderId && item.product.id === rating.productId)
                                                ? <Rating value={ratings.find(rating => order.id === rating.orderId && item.product.id === rating.productId).rating} />
                                                : <button onClick={() => setRatingModal({ orderId: order.id, productId: item.product.id, productName: item.product.name })} type="button" className={`text-green-500 hover:bg-green-50 transition ${!isDelivered && 'hidden'}`}>Rate Product</button>
                                            }
                                            {request ? (
                                                <span className={`text-xs px-2.5 py-1 rounded-full ${request.status === 'REQUESTED' ? 'bg-amber-100 text-amber-700' : request.status === 'REJECTED' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                                    {request.type === 'REFUND' ? 'Refund' : 'Exchange'} · {request.status.charAt(0) + request.status.slice(1).toLowerCase()}
                                                </span>
                                            ) : (
                                                <button onClick={() => setRequestModal(item)} type="button" className={`text-slate-500 hover:bg-slate-100 transition ${!isDelivered && 'hidden'}`}>
                                                    <span className="flex items-center gap-1"><RotateCcwIcon aria-hidden="true" size={13} /> Return / Exchange</span>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    {ratingModal && <RatingModal ratingModal={ratingModal} setRatingModal={setRatingModal} />}
                    {requestModal && <SupportRequestModal order={order} item={requestModal} setShowRequestModal={setRequestModal} />}
                </td>

                <td className="text-center max-md:hidden">{currency}{order.total.toLocaleString('en-IN')}</td>

                <td className="text-left max-md:hidden">
                    <p>{order.address.name}, {order.address.street},</p>
                    <p>{order.address.city}, {order.address.state}, {order.address.zip}, {order.address.country},</p>
                    <p>{order.address.phone}</p>
                </td>

                <td className="text-left space-y-2 text-sm max-md:hidden">
                    <div
                        className={`flex items-center justify-center gap-1 rounded-full p-1 ${order.status === 'confirmed'
                            ? 'text-yellow-500 bg-yellow-100'
                            : order.status === 'delivered'
                                ? 'text-green-500 bg-green-100'
                                : 'text-slate-500 bg-slate-100'
                            }`}
                    >
                        <DotIcon aria-hidden="true" size={10} className="scale-250" />
                        {order.status.split('_').join(' ').toLowerCase()}
                    </div>
                </td>
            </tr>
            {/* Mobile */}
            <tr className="md:hidden">
                <td colSpan={5}>
                    <p className="font-medium text-slate-600">{currency}{order.total.toLocaleString('en-IN')} · {order.paymentMethod === 'STRIPE' ? 'Paid by card' : 'Cash on delivery'}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Placed on {new Date(order.createdAt).toDateString()}</p>
                    <p className="mt-3">{order.address.name}, {order.address.street}</p>
                    <p>{order.address.city}, {order.address.state}, {order.address.zip}, {order.address.country}</p>
                    <p>{order.address.phone}</p>
                    <br />
                    <div className="flex items-center">
                        <span className='text-center mx-auto px-6 py-1.5 rounded bg-green-100 text-green-700' >
                            {order.status.replace(/_/g, ' ').toLowerCase()}
                        </span>
                    </div>
                </td>
            </tr>
            <tr>
                <td colSpan={4}>
                    <div className="border-b border-slate-300 w-6/7 mx-auto" />
                </td>
            </tr>
        </>
    )
}

export default OrderItem
