import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/doctors';

export const fetchDoctors = createAsyncThunk('doctors/fetchDoctors', async (filters = {}) => {
  const { specialty, province } = filters;
  const response = await axios.get(API_URL, {
    params: { specialty, province }
  });
  // Map MongoDB _id to id for frontend consistency
  return response.data.map(doc => ({ ...doc, id: doc._id }));
});

const doctorsSlice = createSlice({
  name: 'doctors',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default doctorsSlice.reducer;
