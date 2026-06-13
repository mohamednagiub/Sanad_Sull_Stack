import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../services/apiClient';
import { Booking, Doctor } from '../../types';

interface BookingState {
  items: Booking[];
  patients: any[];
  doctors: Doctor[];
  loading: boolean;
  error: string | null;
}

const initialState: BookingState = {
  items: [],
  patients: [],
  doctors: [],
  loading: false,
  error: null,
};

export const fetchBookings = createAsyncThunk(
  'bookings/fetchBookings',
  async ({ userId, role }: { userId: string; role: string }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/api/bookings', {
        params: { userId, role },
      });
      return response.data.map((b: any) => ({ ...b, id: b._id || b.id }));
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to fetch bookings' }
      );
    }
  }
);

export const fetchMyPatients = createAsyncThunk(
  'bookings/fetchMyPatients',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/api/bookings/patients');
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to fetch patients' }
      );
    }
  }
);

export const fetchDoctors = createAsyncThunk(
  'bookings/fetchDoctors',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/api/doctors');
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to fetch doctors' }
      );
    }
  }
);

export const createBooking = createAsyncThunk(
  'bookings/createBooking',
  async (bookingData: Partial<Booking>, { rejectWithValue }) => {
    try {
      const response = await apiClient.post('/api/bookings', bookingData);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Booking failed' }
      );
    }
  }
);

export const updateBookingStatus = createAsyncThunk(
  'bookings/updateBookingStatus',
  async ({ id, status }: { id: string; status: string }, { rejectWithValue }) => {
    try {
      const response = await apiClient.patch(`/api/bookings/${id}`, { status });
      return { ...response.data, id: response.data._id || response.data.id };
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Update failed' }
      );
    }
  }
);

const bookingSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {},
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
      .addCase(fetchMyPatients.fulfilled, (state, action: PayloadAction<any[]>) => {
        state.patients = action.payload;
      })
      .addCase(fetchDoctors.fulfilled, (state, action: PayloadAction<Doctor[]>) => {
        state.doctors = action.payload;
      })
      .addCase(updateBookingStatus.fulfilled, (state, action: PayloadAction<Booking>) => {
        const index = state.items.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(createBooking.fulfilled, (state, action: PayloadAction<Booking>) => {
        state.items.unshift(action.payload);
      });
  },
});

export default bookingSlice.reducer;
