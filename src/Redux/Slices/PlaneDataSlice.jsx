import { createSlice } from '@reduxjs/toolkit'
import { defaultPlaneFilters } from '../../utils/planeFilters.js'

const initialState = {
    planeList: [],
    time: 0,
    status_text: 'waiting',
    status_code: 0,
    searchQuery: '',
    filters: { ...defaultPlaneFilters },
}

export const PlaneDataSlice = createSlice({
    name: 'planeData',
    initialState,
    reducers: {
        updatePlaneData: (state, action) => {
            state.planeList = action.payload?.states ?? []
            state.time = action.payload?.time ?? 0
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload
        },
        setFilters: (state, action) => {
            state.filters = { ...state.filters, ...action.payload }
        },
        resetFilters: (state) => {
            state.filters = { ...defaultPlaneFilters }
        },
        updateStatus: (state, action) => {
            if (typeof action.payload === 'number') {
                state.status_code = action.payload
                switch (action.payload) {
                    case 0:
                        state.status_text = 'waiting'
                        break
                    case 1:
                        state.status_text = 'loading'
                        break
                    case 2:
                        state.status_text = 'succeeded'
                        break
                    case 3:
                        state.status_text = 'failed'
                        break
                    case 4:
                        state.status_text = 'connected'
                        break
                    default:
                        state.status_text = 'unknown'
                        break
                }
            } else {
                console.error('status code (action) must be a number')
            }
        },
    },
})

export const {
    updatePlaneData,
    updateStatus,
    setSearchQuery,
    setFilters,
    resetFilters,
} = PlaneDataSlice.actions

export default PlaneDataSlice.reducer