import { configureStore } from '@reduxjs/toolkit'
import reducer from '../feature/Product/ProductSilce'


export const store = configureStore({
    reducer: {
        reducer: ProductReducer,
    }
})