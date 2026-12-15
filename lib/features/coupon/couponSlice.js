import { createSlice } from '@reduxjs/toolkit'
import { couponDummyData } from '@/assets/assets'

const couponSlice = createSlice({
    name: 'coupon',
    initialState: {
        list: couponDummyData,
    },
    reducers: {
        addCoupon: (state, action) => {
            state.list.unshift(action.payload)
        },
        deleteCoupon: (state, action) => {
            const { code } = action.payload
            state.list = state.list.filter((coupon) => coupon.code !== code)
        },
    },
})

export const { addCoupon, deleteCoupon } = couponSlice.actions

export default couponSlice.reducer
