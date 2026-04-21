import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/bookings';

export const fetchBookings = createAsyncThunk('bookings/fetchBookings', async ({ userId, role }, { getState, rejectWithValue }) => {
  try {
    const { auth: { token } } = getState();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params: { userId, role }
    };
    const response = await axios.get(API_URL, config);
    return response.data.map(b => ({ ...b, id: b._id }));
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to fetch bookings' });
  }
});

export const fetchMyPatients = createAsyncThunk('bookings/fetchMyPatients', async (_, { getState, rejectWithValue }) => {
  try {
    const { auth: { token } } = getState();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    const response = await axios.get(`${API_URL}/patients`, config);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to fetch patients' });
  }
});

export const createBooking = createAsyncThunk('bookings/createBooking', async (bookingData, { getState, rejectWithValue }) => {
  try {
    const { auth: { token } } = getState();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    const response = await axios.post(API_URL, bookingData, config);
    return { ...response.data, id: response.data._id };
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Booking failed' });
  }
});

export const updateBookingStatus = createAsyncThunk('bookings/updateBookingStatus', async ({ id, status }, { getState, rejectWithValue }) => {
  try {
    const { auth: { token } } = getState();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    const response = await axios.patch(`${API_URL}/${id}`, { status }, config);
    return { ...response.data, id: response.data._id };
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Update failed' });
  }
});

const bookingSlice = createSlice({
  name: 'bookings',
  initialState: {
    items: [],
    patients: [],
    loading: false,
    error: null,
    lastBooking: null,
  },
  reducers: {
    resetLastBooking: (state) => {
      state.lastBooking = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => { state.loading = true; })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })
      .addCase(fetchMyPatients.pending, (state) => { state.loading = true; })
      .addCase(fetchMyPatients.fulfilled, (state, action) => {
        state.loading = false;
        state.patients = action.payload;
      })
      .addCase(fetchMyPatients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })
      .addCase(createBooking.pending, (state) => { state.loading = true; })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.lastBooking = action.payload;
        state.items.push(action.payload);
      })
      .addCase(updateBookingStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex(b => b.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export const { resetLastBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
