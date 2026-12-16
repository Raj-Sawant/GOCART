import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
        ids: [],
    },
    reducers: {
        toggleWishlist: (state, action) => {
            const { productId } = action.payload
            state.ids = state.ids.includes(productId)
                ? state.ids.filter((id) => id !== productId)
                : [...state.ids, productId]
        },
        hydrateWishlist: (state, action) => {
            state.ids = action.payload.ids || []
        },
    },
})

export const { toggleWishlist, hydrateWishlist } = wishlistSlice.actions

export default wishlistSlice.reducer
