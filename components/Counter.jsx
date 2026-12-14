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
        <div role="group" aria-label="Quantity" className="inline-flex items-center gap-1 sm:gap-3 px-3 py-1 rounded border border-slate-200 max-sm:text-sm text-slate-600">
            <button onClick={removeFromCartHandler} type="button" aria-label="Decrease quantity" className="p-1 select-none">-</button>
            <p aria-live="polite" className="p-1">{cartItems[productId]}</p>
            <button onClick={addToCartHandler} type="button" aria-label="Increase quantity" className="p-1 select-none">+</button>
        </div>
    )
}

export default Counter