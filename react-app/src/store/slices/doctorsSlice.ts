import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../services/apiClient';
import { User } from '../../types';

interface DoctorsState {
  list: User[];
  loading: boolean;
  error: string | null;
}

const initialState: DoctorsState = {
  list: [],
  loading: false,
  error: null,
};

export const fetchDoctors = createAsyncThunk(
  'doctors/fetchDoctors',
  async (filters: { specialty?: string; province?: string } = {}) => {
    const { specialty, province } = filters;
    const response = await apiClient.get('/doctors', {
      params: { specialty, province },
    });
    return response.data.map((doc: any) => ({ ...doc, id: doc._id }));
  }
);

const doctorsSlice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchDoctors.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch doctors';
      });
  },
});

export default doctorsSlice.reducer;
