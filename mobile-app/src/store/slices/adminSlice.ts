import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../services/apiClient';
import { User, Product } from '../../types';

interface AdminState {
  users: User[];
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  users: [],
  products: [],
  loading: false,
  error: null,
};

export const fetchAdminProducts = createAsyncThunk(
  'admin/fetchAdminProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/api/admin/products');
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to fetch products' }
      );
    }
  }
);

export const fetchAdminUsers = createAsyncThunk(
  'admin/fetchAdminUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/api/admin/users');
      return response.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || { message: 'Failed to fetch users' }
      );
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchAdminProducts.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch products';
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.users = action.payload;
      });
  },
});

export default adminSlice.reducer;
