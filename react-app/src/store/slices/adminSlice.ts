import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../services/apiClient';
import { User, Booking, Product } from '../../types';

interface AdminState {
  users: User[];
  bookings: Booking[];
  content: any[];
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  users: [],
  bookings: [],
  content: [],
  products: [],
  loading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk(
  'admin/fetchUsers',
  async (_, thunkAPI) => {
    try {
      const response = await apiClient.get('/admin/users');
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const updateUserStatus = createAsyncThunk(
  'admin/updateUserStatus',
  async ({ userId, status }: { userId: string; status: string }, thunkAPI) => {
    try {
      const response = await apiClient.patch(`/admin/users/${userId}/status`, { status });
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async (userId: string, thunkAPI) => {
    try {
      await apiClient.delete(`/admin/users/${userId}`);
      return userId;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const toggleDoctorFeature = createAsyncThunk(
  'admin/toggleDoctorFeature',
  async (doctorId: string, thunkAPI) => {
    try {
      const response = await apiClient.patch(`/admin/doctors/${doctorId}/feature`, {});
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const fetchAdminBookings = createAsyncThunk(
  'admin/fetchAdminBookings',
  async (_, thunkAPI) => {
    try {
      const response = await apiClient.get('/admin/bookings');
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const updateAdminBookingStatus = createAsyncThunk(
  'admin/updateAdminBookingStatus',
  async ({ bookingId, status }: { bookingId: string; status: string }, thunkAPI) => {
    try {
      const response = await apiClient.patch(`/admin/bookings/${bookingId}/status`, { status });
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const fetchAdminContent = createAsyncThunk(
  'admin/fetchAdminContent',
  async (_, thunkAPI) => {
    try {
      const response = await apiClient.get('/admin/content');
      return response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err);
    }
  }
);

export const createAdminContent = createAsyncThunk(
  'admin/createAdminContent',
  async (contentData: any, thunkAPI) => {
    try {
      const response = await apiClient.post('/admin/content', contentData);
      return response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err);
    }
  }
);

export const deleteAdminContent = createAsyncThunk(
  'admin/deleteAdminContent',
  async (contentId: string, thunkAPI) => {
    try {
      await apiClient.delete(`/admin/content/${contentId}`);
      return contentId;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err);
    }
  }
);

export const fetchAdminProducts = createAsyncThunk(
  'admin/fetchAdminProducts',
  async (_, thunkAPI) => {
    try {
      const response = await apiClient.get('/admin/products');
      return response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err);
    }
  }
);

export const createAdminProduct = createAsyncThunk(
  'admin/createAdminProduct',
  async (productData: any, thunkAPI) => {
    try {
      const response = await apiClient.post('/admin/products', productData);
      return response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err);
    }
  }
);

export const deleteAdminProduct = createAsyncThunk(
  'admin/deleteAdminProduct',
  async (productId: string, thunkAPI) => {
    try {
      await apiClient.delete(`/admin/products/${productId}`);
      return productId;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err);
    }
  }
);

export const updateAdminProduct = createAsyncThunk(
  'admin/updateAdminProduct',
  async ({ productId, productData }: { productId: string; productData: any }, thunkAPI) => {
    try {
      const response = await apiClient.patch(`/admin/products/${productId}`, productData);
      return response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err);
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch users';
      })
      .addCase(updateUserStatus.fulfilled, (state, action: PayloadAction<User>) => {
        const index = state.users.findIndex((u) => u._id === action.payload._id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      .addCase(deleteUser.fulfilled, (state, action: PayloadAction<string>) => {
        state.users = state.users.filter((user) => user._id !== action.payload);
      })
      .addCase(toggleDoctorFeature.fulfilled, (state, action: PayloadAction<User>) => {
        const index = state.users.findIndex((u) => u._id === action.payload._id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      .addCase(fetchAdminBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminBookings.fulfilled, (state, action: PayloadAction<Booking[]>) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchAdminBookings.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch admin bookings';
      })
      .addCase(updateAdminBookingStatus.fulfilled, (state, action: PayloadAction<Booking>) => {
        const index = state.bookings.findIndex((b) => b._id === action.payload._id);
        if (index !== -1) {
          state.bookings[index] = action.payload;
        }
      })
      .addCase(fetchAdminContent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminContent.fulfilled, (state, action: PayloadAction<any[]>) => {
        state.loading = false;
        state.content = action.payload;
      })
      .addCase(fetchAdminContent.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch content';
      })
      .addCase(createAdminContent.fulfilled, (state, action: PayloadAction<any>) => {
        state.content.unshift(action.payload);
      })
      .addCase(deleteAdminContent.fulfilled, (state, action: PayloadAction<string>) => {
        state.content = state.content.filter((c) => c._id !== action.payload);
      })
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
      .addCase(createAdminProduct.fulfilled, (state, action: PayloadAction<Product>) => {
        state.products.unshift(action.payload);
      })
      .addCase(deleteAdminProduct.fulfilled, (state, action: PayloadAction<string>) => {
        state.products = state.products.filter((p) => p._id !== action.payload);
      })
      .addCase(updateAdminProduct.fulfilled, (state, action: PayloadAction<Product>) => {
        const index = state.products.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) {
          state.products[index] = action.payload;
        }
      });
  },
});

export default adminSlice.reducer;
