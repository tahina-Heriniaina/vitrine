import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Booking } from '../../types/index'

interface BookingState {
  currentBooking: Partial<Booking>;
  bookings: Booking[];
}

const initialState: BookingState = {
  currentBooking: {},
  bookings: []
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setBookingData: (state, action: PayloadAction<Partial<Booking>>) => {
      state.currentBooking = { ...state.currentBooking, ...action.payload };
    },
    confirmBooking: (state, action: PayloadAction<Booking>) => {
      state.bookings.push(action.payload);
      state.currentBooking = {};
    },
    clearBooking: (state) => {
      state.currentBooking = {};
    }
  }
});

export const { setBookingData, confirmBooking, clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
