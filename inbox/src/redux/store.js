import { configureStore } from '@reduxjs/toolkit'
// import CounterSiceResucer from "./countersSlice"
import CartSliceReducer from "../redux/cartSlice"
export const Reduxstore = configureStore({
  reducer: {
    //  counter:CounterSiceResucer,
     cart:CartSliceReducer
  },
})