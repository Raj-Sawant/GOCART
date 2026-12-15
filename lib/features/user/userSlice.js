import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        isPlusMember: false,
    },
    reducers: {
        loginUser: (state, action) => {
            state.user = action.payload
        },
        logoutUser: (state) => {
            state.user = null
        },
        setPlusMember: (state, action) => {
            state.isPlusMember = action.payload
        },
    },
})

export const { loginUser, logoutUser, setPlusMember } = userSlice.actions

export default userSlice.reducer
