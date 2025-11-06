import { createSlice } from '@reduxjs/toolkit'
const initVal = {
    count: 0,
    role: "User"
}
const useSlice = createSlice({
    name: "user",
    initialState: initVal,
    reducers: {
        setCount: (state, action) => {
            state.count = Number(action.payload)
        },
        setRole: (state, action) => {
            state.role = action.payload
        }
    }
})
export const { setCount, setRole } = useSlice.actions
export default useSlice.reducer