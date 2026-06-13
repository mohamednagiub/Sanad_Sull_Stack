import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../services/apiClient';
import { Product } from '../../types';

interface StoreState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: StoreState = {
  products: [],
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk('store/fetchProducts', async () => {
  const response = await apiClient.get('/products');
  return response.data;
});

const storeSlice = createSlice({
  name: 'store',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      });
  },
});

export default storeSlice.reducer;
