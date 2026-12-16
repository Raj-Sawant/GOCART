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
        hydrateUser: (state, action) => {
            state.user = action.payload.user || null
            state.isPlusMember = Boolean(action.payload.isPlusMember)
        },
    },
})

export const { loginUser, logoutUser, setPlusMember, hydrateUser } = userSlice.actions

export default userSlice.reducer
