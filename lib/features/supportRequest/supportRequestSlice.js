import { createSlice } from '@reduxjs/toolkit'

const supportRequestSlice = createSlice({
    name: 'supportRequest',
    initialState: {
        list: [],
    },
    reducers: {
        addRequest: (state, action) => {
            state.list.unshift(action.payload)
        },
        updateRequestStatus: (state, action) => {
            const { requestId, status } = action.payload
            const request = state.list.find((request) => request.id === requestId)
            if (request) {
                request.status = status
                request.updatedAt = new Date().toISOString()
            }
        },
    },
})

export const { addRequest, updateRequestStatus } = supportRequestSlice.actions

export default supportRequestSlice.reducer
