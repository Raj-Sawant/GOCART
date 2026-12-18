'use client'
import { addToCart, removeFromCart } from "@/lib/features/cart/cartSlice";
import { useDispatch, useSelector } from "react-redux";

const Counter = ({ productId }) => {

    const { cartItems } = useSelector(state => state.cart);

    const dispatch = useDispatch();

    const addToCartHandler = () => {
        dispatch(addToCart({ productId }))
    }

    const removeFromCartHandler = () => {
        dispatch(removeFromCart({ productId }))
    }

    return (
        <div role="group" aria-label="Quantity" className="inline-flex items-center gap-1 sm:gap-2 px-2.5 py-1 rounded-xl border border-[var(--border)] text-sm text-[var(--text)] bg-[var(--surface)]">
            <button onClick={removeFromCartHandler} type="button" aria-label="Decrease quantity" className="btn size-7 rounded-lg text-lg font-medium hover:bg-slate-100 select-none">-</button>
            <span aria-live="polite" className="odometer-up w-6 text-center font-semibold tabular-nums">{cartItems[productId]}</span>
            <button onClick={addToCartHandler} type="button" aria-label="Increase quantity" className="btn size-7 rounded-lg text-lg font-medium hover:bg-green-100 hover:text-green-700 select-none">+</button>
        </div>
    )
}

export default Counter