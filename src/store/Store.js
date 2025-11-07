import { configureStore } from "@reduxjs/toolkit"
import AuthSlice from './Authslice'


const store = configureStore({
    reducer: {
        auth: AuthSlice,
    }
})

export default store;