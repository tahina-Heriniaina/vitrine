import { configureStore } from '@reduxjs/toolkit'
import carsReducer from '../store/slice/carsSlice'
import bookingReducer from '../store/slice/bookingSlice'

export const store = configureStore({
  reducer: {
    cars: carsReducer,
    booking: bookingReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;