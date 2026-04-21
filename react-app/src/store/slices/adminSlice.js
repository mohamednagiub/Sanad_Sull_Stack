import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin';

// Fetch users
export const fetchUsers = createAsyncThunk(
  'admin/fetchUsers',
  async (_, thunkAPI) => {
    try {
      const { auth: { user } } = thunkAPI.getState();
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      const { data } = await axios.get(`${API_URL}/users`, config);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
  }
);

// Update user status (suspend/activate)
export const updateUserStatus = createAsyncThunk(
  'admin/updateUserStatus',
  async ({ userId, status }, thunkAPI) => {
    try {
      const { auth: { user } } = thunkAPI.getState();
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      const { data } = await axios.patch(`${API_URL}/users/${userId}/status`, { status }, config);
      return data;
    } catch (error) {
       return thunkAPI.rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
  }
);

// Permanently delete user
export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async (userId, thunkAPI) => {
    try {
      const { auth: { user } } = thunkAPI.getState();
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      await axios.delete(`${API_URL}/users/${userId}`, config);
      return userId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
  }
);

// Toggle Doctor Feature
export const toggleDoctorFeature = createAsyncThunk(
  'admin/toggleDoctorFeature',
  async (doctorId, thunkAPI) => {
    try {
      const { auth: { user } } = thunkAPI.getState();
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.patch(`${API_URL}/doctors/${doctorId}/feature`, {}, config);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Fetch all bookings globally for admin
export const fetchAdminBookings = createAsyncThunk(
  'admin/fetchAdminBookings',
  async (_, thunkAPI) => {
    try {
      const { auth: { user } } = thunkAPI.getState();
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get(`${API_URL}/bookings`, config);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Update a booking status as an admin
export const updateAdminBookingStatus = createAsyncThunk(
  'admin/updateAdminBookingStatus',
  async ({ bookingId, status }, thunkAPI) => {
    try {
      const { auth: { user } } = thunkAPI.getState();
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.patch(`${API_URL}/bookings/${bookingId}/status`, { status }, config);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// --- Educational Content Actions ---
export const fetchAdminContent = createAsyncThunk(
  'admin/fetchAdminContent',
  async (_, thunkAPI) => {
    try {
       const { auth: { user } } = thunkAPI.getState();
       const config = { headers: { Authorization: `Bearer ${user.token}` } };
       const { data } = await axios.get(`${API_URL}/content`, config);
       return data;
    } catch(err) {
       return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const createAdminContent = createAsyncThunk(
  'admin/createAdminContent',
  async (contentData, thunkAPI) => {
    try {
       const { auth: { user } } = thunkAPI.getState();
       const config = { headers: { Authorization: `Bearer ${user.token}` } };
       const { data } = await axios.post(`${API_URL}/content`, contentData, config);
       return data;
    } catch(err) {
       return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const deleteAdminContent = createAsyncThunk(
  'admin/deleteAdminContent',
  async (contentId, thunkAPI) => {
    try {
       const { auth: { user } } = thunkAPI.getState();
       const config = { headers: { Authorization: `Bearer ${user.token}` } };
       await axios.delete(`${API_URL}/content/${contentId}`, config);
       return contentId;
    } catch(err) {
       return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// --- Products Actions ---
export const fetchAdminProducts = createAsyncThunk(
  'admin/fetchAdminProducts',
  async (_, thunkAPI) => {
    try {
       const { auth: { user } } = thunkAPI.getState();
       const config = { headers: { Authorization: `Bearer ${user.token}` } };
       const { data } = await axios.get(`${API_URL}/products`, config);
       return data;
    } catch(err) {
       return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const createAdminProduct = createAsyncThunk(
  'admin/createAdminProduct',
  async (productData, thunkAPI) => {
    try {
       const { auth: { user } } = thunkAPI.getState();
       const config = { headers: { Authorization: `Bearer ${user.token}` } };
       const { data } = await axios.post(`${API_URL}/products`, productData, config);
       return data;
    } catch(err) {
       return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const deleteAdminProduct = createAsyncThunk(
  'admin/deleteAdminProduct',
  async (productId, thunkAPI) => {
    try {
       const { auth: { user } } = thunkAPI.getState();
       const config = { headers: { Authorization: `Bearer ${user.token}` } };
       await axios.delete(`${API_URL}/products/${productId}`, config);
       return productId;
    } catch(err) {
       return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const updateAdminProduct = createAsyncThunk(
  'admin/updateAdminProduct',
  async ({ productId, productData }, thunkAPI) => {
    try {
       const { auth: { user } } = thunkAPI.getState();
       const config = { headers: { Authorization: `Bearer ${user.token}` } };
       const { data } = await axios.patch(`${API_URL}/products/${productId}`, productData, config);
       return data;
    } catch(err) {
       return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    users: [],
    bookings: [],
    content: [],
    products: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update User Status
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        const index = state.users.findIndex(u => u._id === action.payload._id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      
      // Delete User
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((user) => user._id !== action.payload);
      })
      
      // Toggle Doctor Feature
      .addCase(toggleDoctorFeature.fulfilled, (state, action) => {
        const index = state.users.findIndex(u => u._id === action.payload._id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      
      // Fetch Bookings
      .addCase(fetchAdminBookings.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAdminBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
        state.error = null;
      })
      .addCase(fetchAdminBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Booking Status
      .addCase(updateAdminBookingStatus.fulfilled, (state, action) => {
        const index = state.bookings.findIndex(b => b._id === action.payload._id);
        if (index !== -1) {
          state.bookings[index] = action.payload;
        }
      })
      
      // Educational Content Actions
      .addCase(fetchAdminContent.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAdminContent.fulfilled, (state, action) => {
        state.loading = false;
        state.content = action.payload;
      })
      .addCase(fetchAdminContent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createAdminContent.fulfilled, (state, action) => {
        state.content.unshift(action.payload);
      })
      .addCase(deleteAdminContent.fulfilled, (state, action) => {
        state.content = state.content.filter((c) => c._id !== action.payload);
      })

      // Products Actions
      .addCase(fetchAdminProducts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAdminProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchAdminProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createAdminProduct.fulfilled, (state, action) => {
        state.products.unshift(action.payload);
      })
      .addCase(deleteAdminProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p._id !== action.payload);
      })
      .addCase(updateAdminProduct.fulfilled, (state, action) => {
        const index = state.products.findIndex(p => p._id === action.payload._id);
        if (index !== -1) state.products[index] = action.payload;
      });
  },
});

export default adminSlice.reducer;
