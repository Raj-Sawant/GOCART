import { createSlice } from '@reduxjs/toolkit'
import { pendingStoresDummyData, storesDummyData } from '@/assets/assets'

const storeSlice = createSlice({
    name: 'store',
    initialState: {
        list: storesDummyData,
        pending: pendingStoresDummyData,
    },
    reducers: {
        approveStore: (state, action) => {
            const { storeId, status } = action.payload
            const index = state.pending.findIndex((store) => store.id === storeId)
            if (index !== -1) {
                const [store] = state.pending.splice(index, 1)
                store.status = status
                store.isActive = status === 'approved'
                store.updatedAt = new Date().toISOString()
                if (status === 'approved') {
                    state.list.push(store)
                }
            }
        },
        addPendingStore: (state, action) => {
            state.pending.push(action.payload)
        },
        toggleStoreActive: (state, action) => {
            const { storeId } = action.payload
            const store = state.list.find((store) => store.id === storeId)
            if (store) {
                store.isActive = !store.isActive
                store.updatedAt = new Date().toISOString()
            }
        },
    },
})

export const { approveStore, addPendingStore, toggleStoreActive } = storeSlice.actions

export default storeSlice.reducer
