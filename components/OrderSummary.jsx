'use client'
import { PlusIcon, SquarePenIcon, XIcon } from 'lucide-react';
import React, { useState } from 'react'
import AddressModal from './AddressModal';
import StripeCheckoutModal from './StripeCheckoutModal';
import { clearCart } from '@/lib/features/cart/cartSlice';
import { addOrder } from '@/lib/features/order/orderSlice';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const FREE_SHIPPING_THRESHOLD = 499
const SHIPPING_FEE = 49

const OrderSummary = ({ totalPrice, items }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹';

    const router = useRouter();
    const dispatch = useDispatch();

    const addressList = useSelector(state => state.address.list);
    const coupons = useSelector(state => state.coupon.list);
    const isPlusMember = useSelector(state => state.user.isPlusMember);

    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [showStripeModal, setShowStripeModal] = useState(false);
    const [couponCodeInput, setCouponCodeInput] = useState('');
    const [coupon, setCoupon] = useState('');

    const shippingFee = totalPrice >= FREE_SHIPPING_THRESHOLD || isPlusMember ? 0 : SHIPPING_FEE
    const couponDiscount = coupon ? (coupon.discount / 100) * totalPrice : 0
    const grandTotal = Math.round(totalPrice + shippingFee - couponDiscount)

    const handleCouponCode = async (event) => {
        event.preventDefault()

        const code = couponCodeInput.trim().toUpperCase()
        const found = coupons.find((coupon) => coupon.code.toUpperCase() === code)

        if (!found) {
            return toast.error('Invalid coupon code. Try NEW20 or OFF10.')
        }
        if (new Date(found.expiresAt) < new Date()) {
            return toast.error('This coupon has expired.')
        }
        if (found.forMember && !isPlusMember) {
            return toast.error('PLUS10 is a member-only coupon. Become a Plus member on the pricing page.')
        }

        setCoupon(found)
        toast.success(`Coupon ${found.code} applied — ${found.discount}% off!`)
    }

    const finalizeOrder = (paymentDone) => {
        const order = {
            id: `ord_${Date.now()}`,
            total: grandTotal,
            status: 'ORDER_PLACED',
            paymentMethod,
            isPaid: paymentDone,
            isCouponUsed: Boolean(coupon),
            coupon: coupon || null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            address: selectedAddress,
            orderItems: items.map((item) => ({
                orderId: null,
                productId: item.id,
                quantity: item.quantity,
                price: item.price,
                product: item,
            })),
        }

        dispatch(addOrder(order))
        dispatch(clearCart())
        router.push('/orders')
    }

    const handlePlaceOrder = async (e) => {
        e.preventDefault()

        if (!selectedAddress) {
            return toast.error('Please select or add a delivery address before placing the order.')
        }

        if (paymentMethod === 'STRIPE') {
            setShowStripeModal(true)
            return
        }

        finalizeOrder(false)
    }

    return (
        <div className='w-full max-w-lg lg:max-w-[340px] bg-slate-50/30 border border-slate-200 text-slate-500 text-sm rounded-xl p-7'>
            <h2 className='text-xl font-medium text-slate-600'>Payment Summary</h2>
            <fieldset>
                <legend className='text-slate-400 text-xs my-4'>Payment Method</legend>
                <div className='flex gap-2 items-center'>
                    <input type="radio" id="COD" name="payment" onChange={() => setPaymentMethod('COD')} checked={paymentMethod === 'COD'} className='accent-gray-500' />
                    <label htmlFor="COD" className='cursor-pointer'>Cash on Delivery</label>
                </div>
                <div className='flex gap-2 items-center mt-1'>
                    <input type="radio" id="STRIPE" name='payment' onChange={() => setPaymentMethod('STRIPE')} checked={paymentMethod === 'STRIPE'} className='accent-gray-500' />
                    <label htmlFor="STRIPE" className='cursor-pointer'>Pay with Card (Stripe)</label>
                </div>
            </fieldset>
            <div className='my-4 py-4 border-y border-slate-200 text-slate-400'>
                <p>Address</p>
                {
                    selectedAddress ? (
                        <div className='flex gap-2 items-center'>
                            <p>{selectedAddress.name}, {selectedAddress.city}, {selectedAddress.state}, {selectedAddress.zip}</p>
                            <button type="button" aria-label="Change address" onClick={() => setSelectedAddress(null)} className='cursor-pointer'>
                                <SquarePenIcon aria-hidden="true" size={18} />
                            </button>
                        </div>
                    ) : (
                        <div>
                            {
                                addressList.length > 0 && (
                                    <select aria-label="Delivery address" className='border border-slate-400 p-2 w-full my-3 outline-none rounded' onChange={(e) => setSelectedAddress(addressList[e.target.value])} defaultValue="">
                                        <option value="" disabled>Select Address</option>
                                        {
                                            addressList.map((address, index) => (
                                                <option key={address.id ?? index} value={index}>{address.name}, {address.city}, {address.state}, {address.zip}</option>
                                            ))
                                        }
                                    </select>
                                )
                            }
                            <button type="button" aria-label="Add address" className='flex items-center gap-1 text-slate-600 mt-1' onClick={() => setShowAddressModal(true)} >Add Address <PlusIcon aria-hidden="true" size={18} /></button>
                        </div>
                    )
                }
            </div>
            <div className='pb-4 border-b border-slate-200'>
                <div className='flex justify-between'>
                    <div className='flex flex-col gap-1 text-slate-400'>
                        <p>Subtotal:</p>
                        <p>Shipping:</p>
                        {coupon && <p>Coupon:</p>}
                    </div>
                    <div className='flex flex-col gap-1 font-medium text-right'>
                        <p>{currency}{totalPrice.toLocaleString('en-IN')}</p>
                        <p>{shippingFee === 0 ? 'Free' : `${currency}${shippingFee}`}</p>
                        {coupon && <p className='text-green-600'>{`-${currency}${Math.round(couponDiscount).toLocaleString('en-IN')}`}</p>}
                    </div>
                </div>
                {
                    !coupon ? (
                        <form onSubmit={e => toast.promise(handleCouponCode(e), { loading: 'Checking Coupon...' })} className='flex justify-center gap-3 mt-3'>
                            <input onChange={(e) => setCouponCodeInput(e.target.value)} value={couponCodeInput} aria-label="Coupon code" type="text" placeholder='Coupon Code' className='border border-slate-400 p-1.5 rounded w-full outline-none' />
                            <button type="submit" className='bg-slate-600 text-white px-3 rounded hover:bg-slate-800 active:scale-95 transition-all'>Apply</button>
                        </form>
                    ) : (
                        <div className='w-full flex items-center justify-center gap-2 text-xs mt-2'>
                            <p>Code: <span className='font-semibold ml-1'>{coupon.code.toUpperCase()}</span></p>
                            <p>{coupon.description}</p>
                            <button type="button" aria-label="Remove coupon" onClick={() => setCoupon('')} className='hover:text-red-700 transition cursor-pointer'>
                                <XIcon aria-hidden="true" size={18} />
                            </button>
                        </div>
                    )
                }
            </div>
            <div className='flex justify-between py-4'>
                <p>Total:</p>
                <p className='font-medium text-right'>{currency}{grandTotal.toLocaleString('en-IN')}</p>
            </div>
            <button onClick={e => toast.promise(handlePlaceOrder(e), { loading: 'placing Order...' })} type="button" className='w-full bg-slate-700 text-white py-2.5 rounded hover:bg-slate-900 active:scale-95 transition-all'>
                {paymentMethod === 'STRIPE' ? `Pay ${currency}${grandTotal.toLocaleString('en-IN')}` : 'Place Order'}
            </button>

            {showAddressModal && (
                <AddressModal
                    setShowAddressModal={setShowAddressModal}
                    onSaved={(address) => setSelectedAddress(address)}
                />
            )}

            {showStripeModal && (
                <StripeCheckoutModal
                    amount={grandTotal}
                    currency={currency}
                    onSuccess={() => { setShowStripeModal(false); finalizeOrder(true) }}
                    onClose={() => setShowStripeModal(false)}
                />
            )}

        </div>
    )
}

export default OrderSummary
