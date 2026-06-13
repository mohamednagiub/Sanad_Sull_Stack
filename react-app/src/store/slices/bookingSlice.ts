import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../services/apiClient';
import { Booking, User } from '../../types';

interface BookingState {
  items: Booking[];
  patients: User[];
  loading: boolean;
  error: string | null;
  lastBooking: Booking | null;
}

const initialState: BookingState = {
  items: [],
  patients: [],
  loading: false,
  error: null,
  lastBooking: null,
};

export const fetchBookings = createAsyncThunk(
  'bookings/fetchBookings',
  async ({ userId, role }: { userId: string; role: string }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/bookings', {
        params: { userId, role },
      });
      return response.data.map((b: any) => ({ ...b, id: b._id }));
    } catch (err: any) {
      return rejectWithValue(err);
    }
  }
);

export const fetchMyPatients = createAsyncThunk(
  'bookings/fetchMyPatients',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/bookings/patients');
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err);
    }
  }
);

export const createBooking = createAsyncThunk(
  'bookings/createBooking',
  async (bookingData: any, { rejectWithValue }) => {
    try {
      const response = await apiClient.post('/bookings', bookingData);
      return { ...response.data, id: response.data._id };
    } catch (err: any) {
      return rejectWithValue(err);
    }
  }
);

export const updateBookingStatus = createAsyncThunk(
  'bookings/updateBookingStatus',
  async ({ id, status }: { id: string; status: string }, { rejectWithValue }) => {
    try {
      const response = await apiClient.patch(`/bookings/${id}`, { status });
      return { ...response.data, id: response.data._id };
    } catch (err: any) {
      return rejectWithValue(err);
    }
  }
);

const bookingSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    resetLastBooking: (state) => {
      state.lastBooking = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action: PayloadAction<Booking[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch bookings';
      })
      .addCase(fetchMyPatients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyPatients.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.loading = false;
        state.patients = action.payload;
      })
      .addCase(fetchMyPatients.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch patients';
      })
      .addCase(createBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action: PayloadAction<Booking>) => {
        state.loading = false;
        state.lastBooking = action.payload;
        state.items.push(action.payload);
      })
      .addCase(createBooking.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Booking failed';
      })
      .addCase(updateBookingStatus.fulfilled, (state, action: PayloadAction<Booking>) => {
        const index = state.items.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export const { resetLastBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
