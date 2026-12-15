import { createSlice } from '@reduxjs/toolkit'
import { productDummyData } from '@/assets/assets'

const productSlice = createSlice({
    name: 'product',
    initialState: {
        list: productDummyData,
    },
    reducers: {
        setProduct: (state, action) => {
            state.list = action.payload
        },
        clearProduct: (state) => {
            state.list = []
        },
        addProduct: (state, action) => {
            state.list.unshift(action.payload)
        },
        toggleProductStock: (state, action) => {
            const { productId } = action.payload
            const product = state.list.find((product) => product.id === productId)
            if (product) {
                product.inStock = !product.inStock
            }
        },
        addProductRating: (state, action) => {
            const { productId, rating } = action.payload
            const product = state.list.find((product) => product.id === productId)
            if (product) {
                product.rating.unshift(rating)
            }
        },
    }
})

export const { setProduct, clearProduct, addProduct, toggleProductStock, addProductRating } = productSlice.actions

export default productSlice.reducer
