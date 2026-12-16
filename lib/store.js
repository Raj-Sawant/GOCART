import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './features/cart/cartSlice'
import productReducer from './features/product/productSlice'
import addressReducer from './features/address/addressSlice'
import ratingReducer from './features/rating/ratingSlice'
import userReducer from './features/user/userSlice'
import couponReducer from './features/coupon/couponSlice'
import orderReducer from './features/order/orderSlice'
import storeReducer from './features/store/storeSlice'
import supportRequestReducer from './features/supportRequest/supportRequestSlice'
import wishlistReducer from './features/wishlist/wishlistSlice'

export const makeStore = () => {
    return configureStore({
        reducer: {
            cart: cartReducer,
            product: productReducer,
            address: addressReducer,
            rating: ratingReducer,
            user: userReducer,
            coupon: couponReducer,
            order: orderReducer,
            store: storeReducer,
            supportRequest: supportRequestReducer,
            wishlist: wishlistReducer,
        },
    })
}
