import { configureStore } from '@reduxjs/toolkit'
import planeDataReducer from './Slices/PlaneDataSlice.jsx'

export const Store = configureStore({
    reducer: {
        planeDataReducer,
    },
})