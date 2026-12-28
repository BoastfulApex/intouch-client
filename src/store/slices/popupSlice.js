import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    value: "",
    product: ""
}

export const popupSlice = createSlice({
    name: 'popup',
    initialState,
    reducers: {
        setPopup: (state, action) => {
            state.value = action.payload
        },
        // The title comes from the open product page, so it does not depend on the products list.
        openOrder: (state, action) => {
            state.value = "order"
            state.product = action.payload
        },
    },
})

export const { setPopup, openOrder } = popupSlice.actions

export default popupSlice.reducer